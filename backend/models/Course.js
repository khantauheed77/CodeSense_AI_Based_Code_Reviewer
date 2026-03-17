const mongoose = require("mongoose");

const CourseSchema = new mongoose.Schema({
  title: String,
  description: String,
  level: String,
  thumbnail: String,
  lessons: [
    {
      title: String,
      content: String,
      videoUrl: String
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Course", CourseSchema);