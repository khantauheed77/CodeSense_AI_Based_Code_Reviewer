console.log('🚀 Starting CodeSense Backend (Simple Mode)...');

require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'CodeSense Backend is running in simple mode!' });
});

// Use fallback routes (no MongoDB required)
console.log('📡 Setting up fallback routes...');
app.use("/api/auth", require("./routes/auth-fallback"));
app.use("/api/user-courses", require("./routes/userCourses-fallback"));

// Simple fallback endpoints
app.use("/api/courses", (req, res) => res.json([]));
app.use("/api/analysis", (req, res) => res.json({ msg: 'Analysis saved (demo mode)' }));
app.use("/api/dashboard", (req, res) => res.json({ 
  totalAnalysis: 0, 
  streak: 0, 
  activeCourses: 0, 
  recentHistory: [] 
}));
app.use("/api/user", (req, res) => res.json({ msg: 'User updated (demo mode)' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT} (Simple Mode)`);
  console.log(`🌐 Health check: http://localhost:${PORT}/health`);
  console.log(`🔐 Auth endpoints: http://localhost:${PORT}/api/auth`);
  console.log('📝 No MongoDB required - using in-memory storage');
});