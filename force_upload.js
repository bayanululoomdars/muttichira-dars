const tdb = require('./config/telegramDB');
const fs = require('fs');

async function sync() {
  const localDb = JSON.parse(fs.readFileSync('local_db.json', 'utf8'));
  
  // Assign to telegramDB's state
  const tg = require('./config/telegramDB');
  Object.assign(tg.dbState, localDb);
  
  console.log('Uploading to Telegram...');
  await tg.uploadDbToTelegram();
  console.log('Done!');
}

sync();
