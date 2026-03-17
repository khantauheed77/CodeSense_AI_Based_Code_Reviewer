const express = require("express");
const Analysis = require("../models/Analysis");

const router = express.Router();

// Save analysis
router.post("/save", async (req, res) => {
  const { userId, code, result } = req.body;
  const saved = await Analysis.create({ userId, code, result });
  res.json(saved);
});

// Get history
router.get("/history/:userId", async (req, res) => {
  const history = await Analysis.find({ userId });
  res.json(history);
});

module.exports = router;