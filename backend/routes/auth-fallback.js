const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const router = express.Router();

// In-memory user storage (for testing without MongoDB)
let users = [
  {
    _id: 'admin-001',
    name: 'Admin User',
    email: 'admin@codesense.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // admin123
    createdAt: new Date().toISOString()
  }
];

// Register
router.post("/register", async (req, res) => {
  try {
    console.log('📝 Registration attempt:', req.body);
    const { name, email, password } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      console.log('❌ Missing required fields');
      return res.status(400).json({ msg: "All fields required" });
    }

    // Check if user exists
    const userExist = users.find(u => u.email === email);
    if (userExist) {
      console.log('❌ User already exists:', email);
      return res.status(400).json({ msg: "User already exists" });
    }

    // Hash password
    const hashed = await bcrypt.hash(password, 10);
    
    // Create user
    const newUser = {
      _id: Date.now().toString(),
      name,
      email,
      password: hashed,
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    console.log('✅ User registered successfully:', email);
    
    // Return user without password
    const { password: _, ...userResponse } = newUser;
    res.json(userResponse);
  } catch (error) {
    console.error('❌ REGISTER ERROR:', error);
    res.status(500).json({ msg: "Server error during registration" });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = users.find(u => u.email === email);
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    // Check password
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ msg: "Invalid credentials" });

    // Create token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'fallback_secret');

    // Return user without password
    const { password: _, ...userResponse } = user;
    res.json({ user: userResponse, token });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ msg: "Server error during login" });
  }
});

module.exports = router;