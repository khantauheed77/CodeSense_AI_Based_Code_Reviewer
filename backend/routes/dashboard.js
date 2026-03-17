const express = require("express");
const Analysis = require("../models/Analysis");
const UserCourse = require("../models/UserCourse");
const DailyLearning = require("../models/DailyLearning");
const UserActivity = require("../models/UserActivity");
const router = express.Router();

function calculateStreak(history) {
  if (!history.length) return 0;
  
  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);
  
  const uniqueDays = new Set(
    history.map(item => {
      const date = new Date(item.createdAt);
      date.setHours(0, 0, 0, 0);
      return date.getTime();
    })
  );
  
  while (uniqueDays.has(currentDate.getTime())) {
    streak++;
    currentDate.setDate(currentDate.getDate() - 1);
  }
  
  return streak;
}

router.get("/:userId", async (req, res) => {
  const userId = req.params.userId;
  
  const history = await Analysis.find({ userId }).sort({ createdAt: -1 });
  const lastAnalysis = history[0] || null;
  const streak = calculateStreak(history);
  
  const activeCourses = await UserCourse.countDocuments({ 
    userId, 
    completedLessons: { $exists: true, $not: { $size: 0 } } 
  });
  
  // Get recent activities from UserActivity collection
  const recentHistory = await UserActivity.find({ userId })
    .sort({ createdAt: -1 })
    .limit(5);
  
  // Calculate total completed topics from all courses
  const userCourses = await UserCourse.find({ userId });
  const totalTopicsCompleted = userCourses.reduce((total, course) => {
    return total + (course.completedLessons?.length || 0);
  }, 0);
  
  // Get today's learning time
  const today = new Date().toISOString().split('T')[0];
  const learningRecord = await DailyLearning.findOne({ userId, date: today });
  const timeSpentMinutes = learningRecord?.timeSpentMinutes || 0;
  
  res.json({
    totalAnalysis: totalTopicsCompleted,
    lastAnalysis,
    streak,
    activeCourses,
    recentHistory,
    timeSpentMinutes
  });
});

module.exports = router;