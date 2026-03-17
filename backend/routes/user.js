const express = require("express");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const router = express.Router();

router.put("/update", async (req, res) => {
  const { userId, name } = req.body;
  const user = await User.findByIdAndUpdate(userId, { name }, { new: true });
  res.json(user);
});

router.put("/password", async (req, res) => {
  const { userId, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  await User.findByIdAndUpdate(userId, { password: hashed });
  res.json({ success: true });
});

module.exports = router;