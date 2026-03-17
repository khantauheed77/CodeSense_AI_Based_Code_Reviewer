const express = require("express");
const UserProfile = require("../models/UserProfile");
const router = express.Router();

// Get user profile
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const profile = await UserProfile.findOne({ userId });
    res.json(profile || { xpPoints: 0, rank: 'Learner', totalTopicsCompleted: 0 });
  } catch (error) {
    res.status(500).json({ error: "Server error getting user profile" });
  }
});

module.exports = router;