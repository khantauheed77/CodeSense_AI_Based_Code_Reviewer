console.log('🔧 Loading environment variables...');
require("dotenv").config();

console.log('📦 Loading Express and dependencies...');
const express = require("express");
const cors = require("cors");

console.log('🗄️ Loading database connection...');
const connectDB = require("./config/db");

console.log('⚙️ Setting up Express app...');
const app = express();
app.use(express.json());
app.use(cors());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'CodeSense Backend is running!' });
});

console.log('🚀 Attempting to connect to database...');

// Connect to MongoDB - FORCE MongoDB usage only
connectDB().then(() => {
  console.log('✅ MongoDB Connected - Using MongoDB routes');
}).catch((error) => {
  console.error('❌ MongoDB connection failed:', error.message);
  console.error('🚨 CRITICAL: MongoDB is required. Please start MongoDB service.');
  process.exit(1);
});

// Use MongoDB routes only
app.use("/api/auth", require("./routes/auth"));
app.use("/api/user-courses", require("./routes/userCourses"));
app.use("/api/learning-time", require("./routes/learningTime"));
app.use("/api/user-profile", require("./routes/userProfile"));

console.log('📡 Setting up routes...');
// Default routes
app.use("/api/courses", require("./routes/courses"));
app.use("/api/analysis", (req, res) => res.json({ msg: 'Analysis saved (demo mode)' }));
app.use("/api/dashboard", require("./routes/dashboard"));
app.use("/api/user", (req, res) => res.json({ msg: 'User updated (demo mode)' }));

const PORT = process.env.PORT || 5000;
console.log(`🎯 Starting server on port ${PORT}...`);
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`🌐 Health check: http://localhost:${PORT}/health`);
  console.log(`🔐 Auth endpoints: http://localhost:${PORT}/api/auth`);
});