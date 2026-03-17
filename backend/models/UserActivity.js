const mongoose = require("mongoose");

const UserActivitySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  activityType: { type: String, required: true }, // "topic_completed", "course_enrolled", etc.
  description: { type: String, required: true },
  courseId: { type: Number },
  courseName: { type: String },
  topicId: { type: Number },
  topicName: { type: String }
}, { timestamps: true });

// Index for efficient queries
UserActivitySchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model("UserActivity", UserActivitySchema);