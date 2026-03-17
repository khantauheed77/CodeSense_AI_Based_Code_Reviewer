const mongoose = require("mongoose");

const UserProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  xpPoints: { type: Number, default: 0 },
  rank: { type: String, default: "Learner" },
  totalTopicsCompleted: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("UserProfile", UserProfileSchema);