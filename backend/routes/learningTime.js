const express = require("express");
const DailyLearning = require("../models/DailyLearning");
const router = express.Router();

// Get today's learning time for a user
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    
    const record = await DailyLearning.findOne({ userId, date: today });
    res.json({ timeSpentMinutes: record?.timeSpentMinutes || 0 });
  } catch (error) {
    res.status(500).json({ error: "Server error getting learning time" });
  }
});

// Add learning time (called when user completes activities)
router.post("/add", async (req, res) => {
  try {
    const { userId, minutesToAdd = 15 } = req.body;
    const today = new Date().toISOString().split('T')[0];
    
    await DailyLearning.findOneAndUpdate(
      { userId, date: today },
      { 
        $inc: { timeSpentMinutes: minutesToAdd },
        $set: { lastActivity: new Date() }
      },
      { upsert: true, new: true }
    );
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Server error adding learning time" });
  }
});

module.exports = router;