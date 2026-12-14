const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const token = (process.env.TELEGRAM_BOT_TOKEN || '').trim();
const chatId = (process.env.TELEGRAM_CHAT_ID || '').trim();
const storageChatId = (process.env.TELEGRAM_STORAGE_CHAT_ID || process.env.TELEGRAM_DB_CHAT_ID || chatId || '').trim();
let lastDbMsgId = null;

function getDbEncryptionKey() {
  const secret = (process.env.DB_ENCRYPTION_KEY || token || 'albayan_default_vault_key').trim();
  return crypto.createHash('sha256').update(secret).digest();
}

function encryptDbPayload(obj) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', getDbEncryptionKey(), iv);
  const plaintext = Buffer.from(JSON.stringify(obj), 'utf8');
  const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const tag = cipher.getAuthTag();
  return JSON.stringify({
    v: 1,
    iv: iv.toString('base64'),
    tag: tag.toString('base64'),
    data: encrypted.toString('base64')
  });
}

function decryptDbPayload(rawText) {
  const parsed = JSON.parse(rawText);
  if (parsed && parsed.v === 1 && parsed.iv && parsed.tag && parsed.data) {
    const decipher = crypto.createDecipheriv(
      'aes-256-gcm',
      getDbEncryptionKey(),
      Buffer.from(parsed.iv, 'base64')
    );
    decipher.setAuthTag(Buffer.from(parsed.tag, 'base64'));
    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(parsed.data, 'base64')),
      decipher.final()
    ]);
    return JSON.parse(decrypted.toString('utf8'));
  }
  return parsed;
}

let dbState = {
  Admission: [],
  Batch: [],
  Contact: [],
  Exam: [],
  ExamResult: [],
  GalleryItem: [],
  HomeSettings: [],
  News: [],
  PortalMessage: [],
  SectionContent: [],
  Settings: [],
  Slider: [],
  Story: [],
  Student: [],
  Subscriber: [],
  User: [],
  Usthad: []
};

// We will fetch from Telegram on startup
let isInitialized = false;
const LOCAL_DB_PATH = path.join(__dirname, '../local_db.json');

const defaultStudents = [];

const defaultUsthads = [];

function saveLocalDb() {
  try {
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(dbState, null, 2), 'utf8');
  } catch (err) {
    console.error('Error saving local_db.json:', err.message);
  }
}

// Helpers to sync to/from Telegram
async function uploadDbToTelegram() {
  saveLocalDb();
  if (!token || !storageChatId) return;
  if ((!dbState.Student || dbState.Student.length === 0) && (!dbState.Usthad || dbState.Usthad.length === 0)) {
    console.warn('⚠️ Skipping Telegram DB upload: Student and Usthad collections are both empty.');
    return;
  }
  try {
    const encryptedStr = encryptDbPayload(dbState);
    const buf = Buffer.from(encryptedStr, 'utf8');
    const formData = new FormData();
    formData.append('chat_id', storageChatId);
    formData.append('disable_notification', 'true');
    const blob = new Blob([buf], { type: 'application/octet-stream' });
    formData.append('document', blob, 'vault.enc');

    const res = await fetch(`https://api.telegram.org/bot${token}/sendDocument`, {
      method: 'POST',
      body: formData
    });
    const data = await res.json();
    if (data.ok) {
      const msgId = data.result.message_id;
      await fetch(`https://api.telegram.org/bot${token}/pinChatMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: storageChatId, message_id: msgId, disable_notification: true })
      });
      if (lastDbMsgId && lastDbMsgId !== msgId) {
        fetch(`https://api.telegram.org/bot${token}/deleteMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: storageChatId, message_id: lastDbMsgId })
        }).catch(() => {});
      }
      lastDbMsgId = msgId;
      console.log('✅ Encrypted DB backed up to Telegram (Pinned Msg ID:', msgId, ')');
    }
  } catch (err) {
    console.error('Failed to backup DB to Telegram:', err.message);
  }
}

// Debounced save
let saveTimeout = null;
function scheduleSave() {
  saveLocalDb();
  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    uploadDbToTelegram();
  }, 5000); // Wait 5 seconds after last write before uploading
}

async function loadDbFromTelegram() {
  // 1. Try reading local_db.json first
  if (fs.existsSync(LOCAL_DB_PATH)) {
    try {
      const localContent = fs.readFileSync(LOCAL_DB_PATH, 'utf8');
      const localJson = JSON.parse(localContent);
      Object.assign(dbState, localJson);
      console.log('✅ Loaded state from local_db.json');
    } catch (e) {
      console.error('Failed to parse local_db.json:', e.message);
    }
  }

  // 2. Try fetching latest from Telegram if token available
  if (token && storageChatId) {
    const candidateChats = storageChatId !== chatId && chatId ? [storageChatId, chatId] : [storageChatId];
    for (const targetChat of candidateChats) {
      try {
        console.log('Fetching latest DB from Telegram...');
        const chatRes = await fetch(`https://api.telegram.org/bot${token}/getChat?chat_id=${targetChat}`);
        const chatData = await chatRes.json();

        const pinnedMsg = chatData.result?.pinned_message;
        if (pinnedMsg && pinnedMsg.document) {
          const fileId = pinnedMsg.document.file_id;
          const fileRes = await fetch(`https://api.telegram.org/bot${token}/getFile?file_id=${fileId}`);
          const fileData = await fileRes.json();
          if (fileData.ok) {
            const filePath = fileData.result.file_path;
            const dlRes = await fetch(`https://api.telegram.org/file/bot${token}/${filePath}`);
            const rawText = await dlRes.text();
            const dbJson = decryptDbPayload(rawText);
            Object.assign(dbState, dbJson);
            if (targetChat === storageChatId) lastDbMsgId = pinnedMsg.message_id;
            console.log('✅ DB State loaded from Telegram.');
            break;
          }
        }
      } catch (err) {
        console.error('Failed to load DB from Telegram:', err.message);
      }
    }
  }

  // 3. Auto-seed defaults if collections are empty
  let needsSave = false;
  if (!dbState.Student || dbState.Student.length === 0) {
    dbState.Student = [...defaultStudents];
    needsSave = true;
  }
  if (!dbState.Usthad || dbState.Usthad.length === 0) {
    dbState.Usthad = [...defaultUsthads];
    needsSave = true;
  }
  if (!dbState.HomeSettings || dbState.HomeSettings.length === 0) {
    dbState.HomeSettings = [{
      _id: 'default_home',
      principalName: 'Sheikhuna Ibrahim Baqavi Al Haithami',
      statsStudents: 87,
      statsUstads: 8,
      statsYears: 50,
      statsAlumni: 50
    }];
    needsSave = true;
  }

  if (needsSave) {
    saveLocalDb();
  }
}

// Mock Mongoose Query Object
class MockQuery {
  constructor(data) {
    this.data = data;
  }
  sort(sortObj) {
    if (!this.data || !Array.isArray(this.data)) return this;
    const key = Object.keys(sortObj)[0];
    const dir = sortObj[key] === -1 || sortObj[key] === 'desc' ? -1 : 1;
    this.data.sort((a, b) => {
      let valA = a[key];
      let valB = b[key];
      if (valA === undefined || valA === null) {
        if (valB === undefined || valB === null) return 0;
        return dir === -1 ? 1 : -1;
      }
      if (valB === undefined || valB === null) {
        return dir === -1 ? -1 : 1;
      }
      if (valA < valB) return -1 * dir;
      if (valA > valB) return 1 * dir;
      return 0;
    });
    return this;
  }
  populate(field) {
    // Basic mock for populate
    return this; 
  }
  async then(resolve, reject) {
    try {
      resolve(this.data);
    } catch(e) {
      reject(e);
    }
  }
}

// Mongoose Mock Model Factory
function createMockModel(modelName) {
  return class MockModel {
    constructor(data) {
      Object.assign(this, data);
      if (!this._id) this._id = crypto.randomBytes(12).toString('hex');
      if (!this.createdAt) this.createdAt = new Date();
    }

    async save() {
      if (!dbState[modelName]) dbState[modelName] = [];
      const collection = dbState[modelName];
      const index = collection.findIndex(item => item._id === this._id);
      if (index !== -1) {
        collection[index] = { ...this };
      } else {
        collection.push({ ...this });
      }
      scheduleSave();
      return this;
    }

    static find(query = {}) {
      if (!dbState[modelName]) dbState[modelName] = [];
      let result = dbState[modelName].filter(item => {
        for (let key in query) {
          if (key === '$or') {
            const orQuery = query[key];
            const match = orQuery.some(q => {
              const k = Object.keys(q)[0];
              return item[k] === q[k];
            });
            if (!match) return false;
            continue;
          }
          if (key === '$in') continue; // Skip complex $in filters for mock
          if (typeof query[key] === 'object' && query[key] !== null) {
            if (query[key].$gt) {
              if (!(new Date(item[key]) > new Date(query[key].$gt))) return false;
            }
          }
          else if (item[key] !== query[key]) return false;
        }
        return true;
      });
      // Deep copy to prevent reference mutation
      result = JSON.parse(JSON.stringify(result));
      result.forEach(doc => {
        doc.save = async function() {
          const idx = dbState[modelName].findIndex(x => x._id === this._id);
          if (idx !== -1) dbState[modelName][idx] = { ...this };
          scheduleSave();
          return this;
        };
      });
      return new MockQuery(result);
    }

    static findOne(query = {}) {
      const result = this.find(query).data;
      if (result && result.length > 0) return new MockQuery(result[0]);
      return new MockQuery(null);
    }

    static findById(id) {
      const item = dbState[modelName].find(x => x._id === id);
      if (item) {
        const copy = JSON.parse(JSON.stringify(item));
        copy.save = async function() {
          const idx = dbState[modelName].findIndex(x => x._id === this._id);
          if (idx !== -1) dbState[modelName][idx] = { ...this };
          scheduleSave();
          return this;
        };
        return new MockQuery(copy);
      }
      return new MockQuery(null);
    }

    static async findByIdAndDelete(id) {
      const index = dbState[modelName].findIndex(x => x._id === id);
      if (index !== -1) {
        const doc = dbState[modelName].splice(index, 1)[0];
        scheduleSave();
        return doc;
      }
      return null;
    }

    static async findOneAndUpdate(query, update, options = {}) {
      let doc = this.findOne(query).data;
      if (doc) {
        const index = dbState[modelName].findIndex(x => x._id === doc._id);
        if (index !== -1) {
          dbState[modelName][index] = { ...dbState[modelName][index], ...update };
          scheduleSave();
          return dbState[modelName][index];
        }
      } else if (options.upsert) {
        const newDoc = new this({ ...query, ...update });
        await newDoc.save();
        return newDoc;
      }
      return null;
    }

    static async countDocuments(query = {}) {
      return this.find(query).data.length;
    }
  };
}

module.exports = {
  uploadDbToTelegram,
  loadDbFromTelegram,
  saveLocalDb,
  scheduleSave,
  dbState,
  Admission: createMockModel('Admission'),
  Batch: createMockModel('Batch'),
  Contact: createMockModel('Contact'),
  Exam: createMockModel('Exam'),
  ExamResult: createMockModel('ExamResult'),
  GalleryItem: createMockModel('GalleryItem'),
  HomeSettings: createMockModel('HomeSettings'),
  News: createMockModel('News'),
  PortalMessage: createMockModel('PortalMessage'),
  SectionContent: createMockModel('SectionContent'),
  Settings: createMockModel('Settings'),
  Slider: createMockModel('Slider'),
  Story: createMockModel('Story'),
  Student: createMockModel('Student'),
  Subscriber: createMockModel('Subscriber'),
  User: createMockModel('User'),
  Usthad: createMockModel('Usthad')
};
