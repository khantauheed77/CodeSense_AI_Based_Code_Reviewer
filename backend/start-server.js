// Debug startup script
console.log('🚀 Starting CodeSense Backend Server...');
console.log('📁 Current directory:', __dirname);
console.log('🔧 Node version:', process.version);

// Check if .env file exists
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  console.log('✅ .env file found');
} else {
  console.log('❌ .env file not found - creating one...');
  fs.writeFileSync(envPath, `MONGO_URI=mongodb://localhost:27017/codesense
JWT_SECRET=codesense_jwt_secret_2024_secure_key`);
  console.log('✅ .env file created');
}

// Load environment variables
require('dotenv').config();
console.log('🔑 JWT_SECRET loaded:', process.env.JWT_SECRET ? 'Yes' : 'No');
console.log('🗄️ MONGO_URI loaded:', process.env.MONGO_URI ? 'Yes' : 'No');

// Start the actual server
console.log('🎯 Starting Express server...');
console.log('📝 Using working server (no MongoDB required)');
require('./server-working.js');