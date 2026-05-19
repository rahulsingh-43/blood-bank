const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors({}));
app.use(express.json());

// Routes
app.use('/api/auth',      require('./routes/authRoutes'));
app.use('/api/hospitals', require('./routes/hospitalRoutes'));
app.use('/api/blood',     require('./routes/bloodRoutes'));
app.use('/api/admin',     require('./routes/adminRoutes'));

const PORT = process.env.PORT || 5000;

async function startServer() {
  let mongoUri = process.env.MONGO_URI;

  // Try external MongoDB first, fall back to in-memory
  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 3000 });
    console.log('✅ Connected to external MongoDB');
  } catch {
    console.log('⚠️  External MongoDB unavailable. Starting embedded MongoDB...');
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongod = await MongoMemoryServer.create();
    mongoUri = mongod.getUri();
    await mongoose.connect(mongoUri);
    console.log('✅ Embedded MongoDB running (in-memory, data seeded on each start)');
  }

  app.listen(PORT, () => {
    console.log(`🚀 Local Blood API running → http://localhost:${PORT}`);
  });

  // Seed demo data
  const seedData = require('./seedData');
  await seedData();
}

startServer().catch(err => {
  console.error('❌ Startup failed:', err.message);
  process.exit(1);
});

module.exports = app;
