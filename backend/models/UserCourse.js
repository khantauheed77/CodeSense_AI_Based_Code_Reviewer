const mongoose = require("mongoose");

const UserCourseSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  courseId: { type: Number, required: true },
  courseName: { type: String, required: true },
  completedLessons: { type: [Number], default: [] },
  enrolledAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("UserCourse", UserCourseSchema);