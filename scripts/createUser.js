/*require('dotenv').config(); // ← à mettre en premier
const connectDB = require('../models/db');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

async function createUser() {
  await connectDB(); // maintenant MONGO_URI est défini

  const hashedPassword = await bcrypt.hash('1234', 10);

  const user = new User({
    username: 'admin',
    password: hashedPassword
  });

  await user.save();
  console.log('User created!');
  process.exit();
}

createUser();
