const mongoose = require("mongoose");

const DailyLearningSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: String, required: true }, // Format: YYYY-MM-DD
  timeSpentMinutes: { type: Number, default: 0 },
  lastActivity: { type: Date, default: Date.now }
}, { timestamps: true });

// Compound index to ensure one record per user per day
DailyLearningSchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("DailyLearning", DailyLearningSchema);