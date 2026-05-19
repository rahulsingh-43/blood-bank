const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Hospital = require('./models/Hospital');
const BloodInventory = require('./models/BloodInventory');

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const hospitals = [
  { name: 'District Government Hospital', address: 'Civil Lines, Main Road, District HQ', phone: '0532-2401234', district: 'Allahabad' },
  { name: 'Sanjay Gandhi Medical College', address: 'Medical College Road, Raebareli Road', phone: '0532-2256789', district: 'Allahabad' },
  { name: 'Moti Lal Nehru Medical College', address: 'George Town, Prayagraj', phone: '0532-2407890', district: 'Allahabad' },
  { name: 'Kamla Nehru Memorial Hospital', address: 'S.P. Marg, Civil Lines', phone: '0532-2408765', district: 'Allahabad' },
  { name: 'Tej Bahadur Sapru Hospital', address: 'Stanley Road, Prayagraj', phone: '0532-2601122', district: 'Allahabad' },
  { name: 'Dufferin Hospital', address: 'Dufferin Road, Prayagraj', phone: '0532-2602233', district: 'Allahabad' },
];

const seedInventory = {
  'District Government Hospital': { 'A+': 25, 'A-': 10, 'B+': 30, 'B-': 8, 'AB+': 15, 'AB-': 5, 'O+': 40, 'O-': 12 },
  'Sanjay Gandhi Medical College': { 'A+': 18, 'A-': 6, 'B+': 22, 'B-': 4, 'AB+': 10, 'AB-': 3, 'O+': 28, 'O-': 7 },
  'Moti Lal Nehru Medical College': { 'A+': 32, 'A-': 14, 'B+': 28, 'B-': 10, 'AB+': 20, 'AB-': 8, 'O+': 45, 'O-': 15 },
  'Kamla Nehru Memorial Hospital': { 'A+': 12, 'A-': 4, 'B+': 16, 'B-': 6, 'AB+': 8, 'AB-': 2, 'O+': 20, 'O-': 5 },
  'Tej Bahadur Sapru Hospital': { 'A+': 20, 'A-': 8, 'B+': 24, 'B-': 7, 'AB+': 12, 'AB-': 4, 'O+': 35, 'O-': 9 },
  'Dufferin Hospital': { 'A+': 15, 'A-': 5, 'B+': 19, 'B-': 5, 'AB+': 9, 'AB-': 3, 'O+': 25, 'O-': 6 },
};

const seedData = async () => {
  try {
    // Create admin if not exists
    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        name: 'Admin',
        mobile: '9999999999',
        password: hashedPassword,
        role: 'admin'
      });
      console.log('✅ Admin created — Mobile: 9999999999, Password: admin123');
    }

    // Create hospitals if not exist
    const hospitalCount = await Hospital.countDocuments();
    if (hospitalCount === 0) {
      for (const h of hospitals) {
        const hospital = await Hospital.create(h);
        const inventoryData = seedInventory[h.name] || {};
        for (const group of BLOOD_GROUPS) {
          await BloodInventory.create({
            hospital: hospital._id,
            bloodGroup: group,
            units: inventoryData[group] || 0
          });
        }
      }
      console.log(`✅ Seeded ${hospitals.length} hospitals with blood inventory`);
    }
  } catch (err) {
    console.error('Seed error:', err.message);
  }
};

module.exports = seedData;
