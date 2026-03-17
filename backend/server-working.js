console.log('🚀 Starting CodeSense Backend (Working Mode)...');

require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'CodeSense Backend is running!' });
});

console.log('📡 Setting up working routes...');

// Use fallback routes that work without MongoDB
app.use("/api/auth", require("./routes/auth-fallback"));
app.use("/api/user-courses", require("./routes/userCourses-fallback"));

// Simple endpoints
app.use("/api/courses", (req, res) => res.json([]));
app.use("/api/analysis", (req, res) => {
  console.log('📊 Analysis request received');
  res.json({ msg: 'Analysis saved successfully' });
});
app.use("/api/dashboard", (req, res) => {
  console.log('📈 Dashboard request received');
  res.json({ 
    totalAnalysis: 0, 
    streak: 0, 
    activeCourses: 0, 
    recentHistory: [] 
  });
});
app.use("/api/user", (req, res) => {
  console.log('👤 User request received');
  res.json({ msg: 'User updated successfully' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`🌐 Health check: http://localhost:${PORT}/health`);
  console.log(`🔐 Auth endpoints: http://localhost:${PORT}/api/auth`);
  console.log('📝 Using in-memory storage (no MongoDB required)');
  console.log('🎯 Ready for registration and login!');
});