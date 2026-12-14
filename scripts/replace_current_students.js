const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const tdb = require('../config/telegramDB');

const NEW_STUDENTS = [
  { id: '125', name: 'Mahmood P', place: 'Edappal', father: 'Ahmed Baqavi', dob: '31-12-2004', phone: '9544380642', batch: '7' },
  { id: '128', name: 'Muhammed Nihal C', place: 'Manjeri', father: 'Abdul Jaleel C', dob: '06-10-2006', phone: '9995272019', batch: '7' },
  { id: '130', name: 'Danish Mahmood. P', place: 'Manjeri', father: 'Swalahudheen', dob: '23-09-2004', phone: '8943449087', batch: '7' },
  { id: '133', name: 'Muhammed Rashiqe P', place: 'Kizhisseri', father: 'Abdu Raheem', dob: '11-09-2005', phone: '9746982984', batch: '7' },
  { id: '134', name: 'Midlaj K', place: 'Kizhisseri', father: 'Abubakar Musliyar', dob: '19-04-2005', phone: '9567860789', batch: '7' },
  { id: '136', name: 'Midlaj Cp', place: 'Vengad', father: 'Muhammad Shafi', dob: '28-12-2005', phone: '8891454816', batch: '7' },
  { id: '139', name: 'Mohammed Nufaih', place: 'Kuttipara', father: 'Jaleel', dob: '02-11-2004', phone: '9745449087', batch: '7' },
  { id: '140', name: 'Sayyid Mohammed Zainul Abid Kp', place: 'Valanchery', father: 'Hibathulla', dob: '15-04-2005', phone: '7025325720', batch: '7' },
  { id: '141', name: 'Muhammad Shaduli', place: 'Vettichira', father: 'Ali', dob: '16-10-2004', phone: '9072827071', batch: '7' },
  { id: '142', name: 'Muhammed Sahlan P', place: 'Valanchery', father: 'Saidalikkutty', dob: '27-11-2006', phone: '7736243476', batch: '7' },
  { id: '143', name: 'Muhammed Semeem Ck', place: 'Karekkad', father: 'Haneefa', dob: '29-08-2005', phone: '7907145090', batch: '7' },
  { id: '145', name: 'Muhiyuddeen Km', place: 'Kuttiady', father: 'Muhammed Basheer', dob: '', phone: '9061633993', batch: '7' },
  { id: '146', name: 'Muhammed Uvais Pc', place: 'Kizhisseri', father: 'Ummer Kutty', dob: '16-08-2004', phone: '9605532036', batch: '7' },
  { id: '147', name: 'Muhammed Sinan Kt', place: 'Kizhisseri', father: 'Avarankutty', dob: '08-03-2007', phone: '9656323831', batch: '7' },
  { id: '156', name: 'Muhammed Asharaf Cp', place: 'Calicut', father: 'Muhammed Rafi Cp', dob: '07-04-2007', phone: '9847863045', batch: '6' },
  { id: '157', name: 'Muhammed Rasmil K', place: 'Kundoor', father: 'Abbas', dob: '01-04-2007', phone: '9656670842', batch: '6' },
  { id: '158', name: 'Marvan Pp', place: 'Kundoor', father: 'Abdhullah', dob: '15-09-2007', phone: '9947345630', batch: '6' },
  { id: '159', name: 'Nashan Pp', place: 'Kundoor', father: 'Abdhullah', dob: '15-09-2007', phone: '9947345630', batch: '6' },
  { id: '160', name: 'Mohammed Adil Pv', place: 'Kundoor', father: 'Yoosuf Pv', dob: '11-07-2008', phone: '9074476019', batch: '6' },
  { id: '161', name: 'Muhammed Jamal C', place: 'Manjeri', father: 'Abdul Shukkoor', dob: '13-08-2009', phone: '7012165192', batch: '6' },
  { id: '164', name: 'Mohammad Umer Mukthar Ok', place: 'Panakkad', father: 'Abdu Raheem Ok', dob: '15-09-2007', phone: '9656523447', batch: '6' },
  { id: '166', name: 'Muhammed Sadeed P', place: 'Kottakkal', father: 'Moidheen Kutty', dob: '21-10-2008', phone: '9947222986', batch: '6' },
  { id: '167', name: 'Muhammed Amjad T', place: 'Manjeri', father: 'Ibraheem Busthani', dob: '09-02-2008', phone: '7909220130', batch: '6' },
  { id: '168', name: 'Muhammed Sinan Vp', place: 'Kadampuza', father: 'Ayyoob', dob: '05-03-2007', phone: '7306877372', batch: '6' },
  { id: '170', name: 'Muhammad Shabeeb P', place: 'Kizhisheri', father: 'Shamsudheen', dob: '12-11-2007', phone: '6238690140', batch: '6' },
  { id: '171', name: 'Ajmal Nasim P', place: 'Manjeri', father: 'Nisar P', dob: '19-10-2007', phone: '8590965961', batch: '6' },
  { id: '173', name: 'Muhammed Rishad Mp', place: 'Athavanad', father: 'Abdul Salam', dob: '07-06-2007', phone: '9744951605', batch: '6' },
  { id: '179', name: 'Muhammad Rasheeque K', place: 'Kondotty', father: 'Saidalavi', dob: '31-12-2006', phone: '8547513160', batch: '6' },
  { id: '183', name: 'Muhammed Adnan V', place: 'Muttiyara', father: 'Alavikutty', dob: '04-10-2007', phone: '9847782899', batch: '6' },
  { id: '184', name: 'Sayyid Shafeeh Jifri Kp', place: 'Chemmad', father: 'Seethy Koyo Thagal', dob: '28-10-2007', phone: '8078447519', batch: '6' },
  { id: '185', name: 'Muhammad Rashid T', place: 'Kizhissheri', father: 'Ashref', dob: '14-11-2007', phone: '8590376811', batch: '6' },
  { id: '186', name: 'Muhammed Rashid P', place: 'Kizhsseri', father: 'Abdurahim', dob: '31-05-2007', phone: '9847727882', batch: '6' },
  { id: '188', name: 'Muheenudeen Mp', place: 'Athavanad', father: 'Ali Faizy', dob: '02-05-2008', phone: '9072527071', batch: '6' },
  { id: '191', name: 'Sayyid Muhammed Mushab Kp', place: 'Valanchery', father: 'Kunhi Koya Thangal', dob: '16-02-2008', phone: '9846016392', batch: '6' },
  { id: '192', name: 'Sayyid Muhammed Dilshan Km', place: 'Pandikkad', father: 'Sayyid Ali', dob: '11-06-2006', phone: '9496026804', batch: '6' },
  { id: '193', name: 'Muhammed Unais P', place: 'Edappal', father: 'Ibraheem Baqavi', dob: '17-10-2006', phone: '9946821119', batch: '6' },
  { id: '194', name: 'Abdul Basith V', place: 'Kalikandam', father: 'Abbas V', dob: '05-09-2007', phone: '8137985821', batch: '6' },
  { id: '201', name: 'Mohammed Aslam Tk', place: 'Pallippuram', father: 'Yoonus', dob: '04-05-2006', phone: '9633789647', batch: '7' },
  { id: '202', name: 'Muhammed Sinan Kk', place: 'Kizhisseri', father: 'Abdul Asees Emani', dob: '08-07-2009', phone: '7025692302', batch: '4' },
  { id: '203', name: 'Junaid Vettan', place: 'Puthanathani', father: 'Saidalavi Vettan', dob: '02-10-2006', phone: '8590355581', batch: '6' },
  { id: '204', name: 'Mueenudheen Km', place: 'Kuttiady', father: 'Muhammad Basheer', dob: '03-11-2011', phone: '9207042918', batch: '4' },
  { id: '205', name: 'Shaheen Ali Pt', place: 'Puthupparamba', father: 'Ahammad Kunhi', dob: '08-12-2006', phone: '9846400467', batch: '6' },
  { id: '206', name: 'Muhammed Rishad P', place: 'Kizhisseri', father: 'Abdu Raheem', dob: '21-11-2009', phone: '7994923984', batch: '4' },
  { id: '207', name: 'Muhammed Muhsin Pv', place: 'Ponnani', father: 'Kunhi Moossa', dob: '07-08-2009', phone: '9947425111', batch: '4' },
  { id: '213', name: 'Muhammed Hisham Vp', place: 'Manjeri', father: 'Hasif', dob: '05-02-2010', phone: '9447268416', batch: '4' },
  { id: '214', name: 'Swalahudheen Ayyoobi Et', place: 'Padikkal', father: 'Haneefa', dob: '', phone: '8281359937', batch: '4' },
  { id: '215', name: 'Muhammed Anshif P', place: 'Muttichira', father: 'Jasheer', dob: '10-03-2011', phone: '9895110358', batch: '4' },
  { id: '216', name: 'Muhammed Farhan Pk', place: 'Kizhisseri', father: 'Shahid Hameed Pk', dob: '08-05-2011', phone: '9048830202', batch: '4' },
  { id: '217', name: 'Muhammad Shabeeb.M', place: 'Manjeri Kuttippara', father: 'Abdu Rahiman', dob: '11-09-2010', phone: '9846719755', batch: '4' },
  { id: '218', name: 'Muhammed Rabeeh. M', place: 'Alinchuvad', father: 'Sakeer', dob: '10-01-2011', phone: '9496962219', batch: '4' },
  { id: '219', name: 'Muhammed Arshad Cp', place: 'Calicut', father: 'Muhammed Rafi Cp', dob: '24-03-2010', phone: '7907132580', batch: '4' },
  { id: '220', name: 'Muhammed Irshad Vp', place: 'Muttichira', father: 'Firos', dob: '25-02-2011', phone: '7034214517', batch: '4' },
  { id: '221', name: 'Muhammed Jamsiyas M', place: 'Valiyaparamb', father: 'Muhammed Muneer M', dob: '21-07-2010', phone: '8075956080', batch: '4' },
  { id: '222', name: 'Muhammed Shuhaib P', place: 'Kosheri', father: 'Shamsideen', dob: '05-04-2010', phone: '9746109556', batch: '4' },
  { id: '223', name: 'Muhammed Farhan Ch', place: 'Koimanna', father: 'Sidheekulakbar', dob: '31-05-2010', phone: '9744525573', batch: '4' },
  { id: '229', name: 'Muhammed Hashir M', place: 'Velimukku', father: 'Jabir', dob: '16-08-2013', phone: '9895814291', batch: '3' },
  { id: '231', name: 'Muhammed Suhail Nk', place: 'Kurumbathur', father: 'Ibrahim', dob: '08-12-2012', phone: '8714702002', batch: '3' },
  { id: '232', name: 'Abdul Basith Nk', place: 'Kurumbathur', father: 'Saidalavi', dob: '10-03-2013', phone: '9544321047', batch: '3' },
  { id: '233', name: 'Naveed Ahmad Mp', place: 'Kurumbathur', father: 'Navas', dob: '12-01-2012', phone: '8667695296', batch: '3' },
  { id: '235', name: 'Swalih Abdu Rahman Kp', place: 'Chengarangulam', father: 'Abbas', dob: '02-10-2010', phone: '7510452923', batch: '3' },
  { id: '236', name: 'Muhammed Shamveel P', place: 'Parappanangadi', father: 'Najmudheen', dob: '06-01-2013', phone: '9895211509', batch: '3' },
  { id: '237', name: 'Muhammed Bishr', place: 'Manjeri', father: 'Mujeeb Rahman', dob: '18-09-2012', phone: '9846863278', batch: '3' },
  { id: '238', name: 'Muhmmed Salman N', place: 'Kuzhimanna', father: 'Falalurahman N', dob: '31-07-2013', phone: '9605972240', batch: '3' },
  { id: '239', name: 'Muhammed Salim Kk', place: 'Kizhisseri', father: 'Abdul Azeez', dob: '', phone: '7025692302', batch: '3' },
  { id: '240', name: 'Mohammad Yaseen Ok', place: 'Panakkad', father: 'Abdu Raheem Ok', dob: '21-03-2013', phone: '9656523447', batch: '3' },
  { id: '241', name: 'Muhammed Ajsal Cp', place: 'Panakkad', father: 'Abdul Latheef', dob: '', phone: '9747675050', batch: '3' },
  { id: '242', name: 'Muhammed Uvais C', place: 'Kundoor', father: 'Abdul Bari', dob: '', phone: '8606824892', batch: '3' },
  { id: '243', name: 'Swadiq Ali N', place: 'Vellachal', father: 'Musthafa', dob: '09-06-2012', phone: '7356060061', batch: '3' },
  { id: '244', name: 'Muhammed Ahnaf P', place: 'Tanur', father: 'Hameed', dob: '12-08-2012', phone: '7012167019', batch: '3' },
  { id: '245', name: 'Al Ameen Ep', place: 'Pookolathur', father: 'Abubakar', dob: '10-07-2012', phone: '6238352846', batch: '3' },
  { id: '248', name: 'Muhammed Midlaj K', place: 'Manjeri', father: 'Ismayil Mahiri', dob: '14-05-2013', phone: '9846146233', batch: '3' },
  { id: '250', name: 'Muhammed Nishan P', place: 'Manjeri', father: 'Muneer', dob: '12-05-2012', phone: '9645204744', batch: '3' },
  { id: '252', name: 'Sahd P', place: 'Edappal', father: 'Ahamad Baqavi', dob: '28-08-2014', phone: '9747818579', batch: '3' },
  { id: '253', name: 'Muhammed Fayas Pt', place: 'Tanur', father: 'Kabeer', dob: '16-02-2014', phone: '9847907668', batch: '3' },
  { id: '254', name: 'Muhammed Nihad P', place: 'Panthallur', father: 'Muneer', dob: '06-03-2008', phone: '8606443575', batch: '6' },
  { id: '255', name: 'Muhammed Mishal T', place: 'Manjeri', father: 'Mujeeb Rahman', dob: '12-04-2011', phone: '9895834520', batch: '3' },
  { id: '256', name: 'Abdul Muhaimin K', place: 'Nilambur', father: 'Arshudheen Baqavi', dob: '13-06-2014', phone: '9048389199', batch: '3' },
  { id: '257', name: 'Muhammed Ibrahim K', place: 'Vengara', father: 'Abdul Majeed', dob: '08-06-2013', phone: '9744460732', batch: '1' },
  { id: '258', name: 'Muhammed Anas Vk', place: 'Vengara', father: 'Abdul Hameed', dob: '07-02-2013', phone: '9847261255', batch: '1' },
  { id: '259', name: 'Fahad N', place: 'Vellachal', father: 'Abdul Gafoor', dob: '20-04-2015', phone: '9895965771', batch: '1' },
  { id: '260', name: 'Muhammed Mahmood Nk', place: 'Athavanad', father: 'Muhammedali Nk', dob: '17-07-2014', phone: '9656006994', batch: '1' },
  { id: '261', name: 'Muhammed Arshaq V', place: 'Alinchuvad', father: 'Anvar', dob: '22-11-2013', phone: '9895017718', batch: '1' },
  { id: '262', name: 'Abdulla Umar P', place: 'Edappal', father: 'Abdul Rasheed', dob: '13-01-2017', phone: '8943703870', batch: '1' },
  { id: '263', name: 'Muhammed Ameen Au', place: 'Chirayangad', father: 'Usman', dob: '03-12-2015', phone: '9847554420', batch: '1' },
  { id: '264', name: 'Muhammed Abdulla Saeed P', place: 'Edappal', father: 'Abdul Rasheed', dob: '22-10-2015', phone: '8943703870', batch: '1' },
  { id: '266', name: 'Muhammed Shibili P', place: 'Pulyekode', father: 'Basheer', dob: '15-01-2015', phone: '9562197594', batch: '1' },
  { id: '267', name: 'Muhammed Yaseen Ap', place: 'Kakkadampuram', father: 'Basheer', dob: '23-12-2014', phone: '9188483864', batch: '1' },
  { id: '268', name: 'Muhammed Saeed K', place: 'Manjeri', father: 'Ismayil Mahiri', dob: '06-08-2015', phone: '9846146233', batch: '1' },
  { id: '269', name: 'Sahad V', place: 'Alinchuvad', father: 'Marakkar', dob: '02-10-2013', phone: '9809331460', batch: '1' },
  { id: '270', name: 'Muhammed Shaheem Ek', place: 'Velimukku', father: 'Khalid', dob: '02-02-2014', phone: '8086847271', batch: '1' },
  { id: '272', name: 'Muhammed Shahid Ok', place: 'Panakkad', father: 'Abdul Raoof', dob: '21-11-2014', phone: '9946026083', batch: '1' },
  { id: '273', name: 'Muhammed Razi K', place: 'Manjeri', father: 'Basheer', dob: '', phone: '9895756887', batch: '1' },
  { id: '274', name: 'Ishan Muhammed Pn', place: 'Velimukku', father: 'Shareef', dob: '04-10-2015', phone: '9995899688', batch: '1' },
  { id: '275', name: 'Muhammed Muhyidheen Ct', place: 'Tirur', father: 'Fahad', dob: '09-12-2015', phone: '8089509051', batch: '1' },
  { id: '276', name: 'Muhammed Fasmil M', place: 'Manjeri', father: 'Faisal', dob: '21-01-2015', phone: '9895913906', batch: '1' },
  { id: '277', name: 'Muhammed Ali', place: 'Yarathumpadi', father: 'Thajudheen', dob: '26-10-2015', phone: '7994750312', batch: '1' },
  { id: '278', name: 'Muhammed Rizwan At', place: 'Pukayur', father: 'Jahfar', dob: '02-08-2013', phone: '7559820824', batch: '1' },
  { id: '279', name: 'Muhammed Abdu Rahman', place: 'Alinchuvad', father: 'Khalid', dob: '03-03-2015', phone: '6282637945', batch: '1' },
  { id: '280', name: 'Muhammed Thahseen M', place: 'Panangangara', father: 'Alavi', dob: '', phone: '9526491205', batch: '1' },
  { id: '281', name: 'Muhammed Abdu Rahman P', place: 'Padikkal', father: 'Siddheeq', dob: '24-03-2010', phone: '9847376062', batch: '3' },
  { id: '282', name: 'Muhammed Shadin Ek', place: 'Kaliyattamukku', father: 'Swadiq Ali', dob: '26-04-2016', phone: '9061584530', batch: '1' },
  { id: '283', name: 'Muhammed Adil M', place: 'Manjeri', father: 'Mujeeb Rahman', dob: '31-08-2015', phone: '9846863278', batch: '1' },
  { id: '284', name: 'Muhammed Shafas P', place: 'Kakkadampuram', father: 'Shamsudheen', dob: '02-08-2014', phone: '7994163947', batch: '1' },
  { id: '285', name: 'Abdul Hadi Kt', place: 'Velimukku', father: 'Abdul Muhaimin', dob: '06-01-2013', phone: '9809424590', batch: '1' }
];

async function run() {
  console.log('Loading DB from Telegram...');
  await tdb.loadDbFromTelegram();
  const allStudents = tdb.dbState.Student || [];
  const alumniOnly = allStudents.filter(s => s.isAlumni === true);
  console.log(`Found ${allStudents.length} total Student records (${alumniOnly.length} Alumni, ${allStudents.length - alumniOnly.length} Current Students).`);

  // Replace current students while keeping Alumni intact
  const newCurrentStudents = NEW_STUDENTS.map(s => ({
    _id: 'std_' + s.id,
    admissionNo: s.id,
    name: s.name,
    place: s.place,
    fatherName: s.father,
    dob: s.dob,
    phone: s.phone,
    batchNumber: s.batch,
    password: '1234',
    role: 'student',
    isAlumni: false,
    status: 'Current Student',
    photoUrl: 'img/new_logo.png'
  }));

  tdb.dbState.Student = [...alumniOnly, ...newCurrentStudents];
  console.log(`Replaced current students: ${newCurrentStudents.length} new current students + ${alumniOnly.length} alumni = ${tdb.dbState.Student.length} total.`);

  tdb.saveLocalDb();
  await tdb.uploadDbToTelegram();
  console.log('Database saved locally and uploaded to Telegram!');
}

run().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
