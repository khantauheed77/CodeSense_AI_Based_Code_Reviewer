const express = require("express");
const UserCourse = require("../models/UserCourse");
const UserStreak = require("../models/UserStreak");
const DailyLearning = require("../models/DailyLearning");
const UserActivity = require("../models/UserActivity");
const UserProfile = require("../models/UserProfile");
const router = express.Router();

// Auto-enroll user in a course
router.post("/enroll", async (req, res) => {
  try {
    const { userId, courseId, courseName } = req.body;

    // Course metadata
    const courseData = {
      1: { name: "Practice C++", maxTopics: 17 },
      2: { name: "Practice Python", maxTopics: 18 },
      3: { name: "Practice Java", maxTopics: 14 },
    };

    const course = courseData[courseId];
    if (!course) {
      return res.status(400).json({ error: "Invalid course" });
    }

    let record = await UserCourse.findOne({ userId, courseId });

    if (!record) {
      record = await UserCourse.create({
        userId,
        courseId,
        courseName: course.name,
        completedLessons: []
      });
    }

    res.json(record);
  } catch (error) {
    console.error('Enroll error:', error);
    res.status(500).json({ error: "Server error enrolling in course" });
  }
});

router.post("/update", async (req, res) => {
  try {
    const { userId, courseId, topicId } = req.body;

    // Course metadata
    const courseData = {
      1: { name: "Practice C++", maxTopics: 17 },
      2: { name: "Practice Python", maxTopics: 18 },
      3: { name: "Practice Java", maxTopics: 14 },
    };

    const course = courseData[courseId];
    if (!course || topicId < 1 || topicId > course.maxTopics) {
      return res.status(400).json({ error: "Invalid topic or course" });
    }

    let record = await UserCourse.findOne({ userId, courseId });

    if (!record) {
      // First time - enroll user in course
      record = await UserCourse.create({
        userId,
        courseId,
        courseName: course.name,
        completedLessons: [topicId]
      });
      console.log(`✅ User ${userId} enrolled in course: ${course.name}`);
      
      // Log enrollment activity
      await UserActivity.create({
        userId,
        activityType: "course_enrolled",
        description: `Enrolled in ${course.name}`,
        courseId,
        courseName: course.name
      });
      
      // Log topic completion activity
      await UserActivity.create({
        userId,
        activityType: "topic_completed",
        description: `Completed topic ${topicId} in ${course.name}`,
        courseId,
        courseName: course.name,
        topicId
      });
    } else {
      // Update existing enrollment
      if (!record.completedLessons.includes(topicId)) {
        record.completedLessons.push(topicId);
        await record.save();
        
        // Log activity
        await UserActivity.create({
          userId,
          activityType: "topic_completed",
          description: `Completed topic ${topicId} in ${course.name}`,
          courseId,
          courseName: course.name,
          topicId
        });
      }
    }

    // Update streak after completing topic
    await updateUserStreak(userId);
    
    // Add learning time (15 minutes per completed topic)
    await addLearningTime(userId, 15);
    
    // Update user profile (XP and rank)
    await updateUserProfile(userId);

    res.json(record);
  } catch (error) {
    console.error('Update lesson error:', error);
    res.status(500).json({ error: "Server error updating progress" });
  }
});

// Streak management

async function updateUserStreak(userId) {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let streak = await UserStreak.findOne({ userId });
    
    if (!streak) {
      // First time - create streak
      streak = await UserStreak.create({
        userId,
        currentStreak: 1,
        longestStreak: 1,
        lastActivityDate: today
      });
    } else {
      const lastActivity = new Date(streak.lastActivityDate);
      lastActivity.setHours(0, 0, 0, 0);
      
      const daysDiff = Math.floor((today - lastActivity) / (1000 * 60 * 60 * 24));
      
      if (daysDiff === 0) {
        // Same day - no change
        return streak;
      } else if (daysDiff === 1) {
        // Consecutive day - increment streak
        streak.currentStreak += 1;
        streak.longestStreak = Math.max(streak.longestStreak, streak.currentStreak);
      } else {
        // Gap in days - reset streak
        streak.currentStreak = 1;
      }
      
      streak.lastActivityDate = today;
      await streak.save();
    }
    
    return streak;
  } catch (error) {
    console.error('Streak update error:', error);
  }
}

async function addLearningTime(userId, minutes) {
  try {
    const today = new Date().toISOString().split('T')[0];
    
    await DailyLearning.findOneAndUpdate(
      { userId, date: today },
      { 
        $inc: { timeSpentMinutes: minutes },
        $set: { lastActivity: new Date() }
      },
      { upsert: true, new: true }
    );
  } catch (error) {
    console.error('Learning time update error:', error);
  }
}

async function updateUserProfile(userId) {
  try {
    // Calculate total completed topics across all courses
    const userCourses = await UserCourse.find({ userId });
    const totalTopics = userCourses.reduce((total, course) => {
      return total + (course.completedLessons?.length || 0);
    }, 0);
    
    // Calculate XP (100 points per topic)
    const xpPoints = totalTopics * 100;
    
    // Determine rank based on topics completed
    let rank = 'Learner';
    if (totalTopics >= 50) rank = 'Expert';
    else if (totalTopics >= 20) rank = 'Advanced';
    else if (totalTopics >= 5) rank = 'Intermediate';
    
    // Update or create user profile
    await UserProfile.findOneAndUpdate(
      { userId },
      { 
        xpPoints,
        rank,
        totalTopicsCompleted: totalTopics
      },
      { upsert: true, new: true }
    );
  } catch (error) {
    console.error('User profile update error:', error);
  }
}

// Get user streak
router.get("/streak/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const streak = await UserStreak.findOne({ userId });
    res.json(streak || { currentStreak: 0, longestStreak: 0 });
  } catch (error) {
    console.error('Get streak error:', error);
    res.status(500).json({ error: "Server error getting streak" });
  }
});

// Get all enrolled courses for a user (must come before /:userId/:courseId)
router.get("/enrolled/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const enrolledCourses = await UserCourse.find({ userId }).sort({ enrolledAt: -1 });
    res.json(enrolledCourses);
  } catch (error) {
    console.error('Get enrolled courses error:', error);
    res.status(500).json({ error: "Server error getting enrolled courses" });
  }
});

router.get("/:userId/:courseId", async (req, res) => {
  try {
    const { userId, courseId } = req.params;
    const progress = await UserCourse.findOne({ userId, courseId });
    res.json(progress || { completedLessons: [] });
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({ error: "Server error getting progress" });
  }
});

module.exports = router;