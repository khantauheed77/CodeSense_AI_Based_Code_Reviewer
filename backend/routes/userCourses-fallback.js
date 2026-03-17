const express = require("express");
const router = express.Router();

// Persistent storage using JSON file (for testing without MongoDB)
const fs = require('fs');
const path = require('path');
const progressFile = path.join(__dirname, '../data/userProgress.json');

// Ensure data directory exists
const dataDir = path.dirname(progressFile);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Load existing progress from file
let userProgress = [];
try {
  if (fs.existsSync(progressFile)) {
    userProgress = JSON.parse(fs.readFileSync(progressFile, 'utf8'));
  }
} catch (error) {
  console.log('No existing progress file found, starting fresh');
}

// Save progress to file
function saveProgress() {
  try {
    fs.writeFileSync(progressFile, JSON.stringify(userProgress, null, 2));
  } catch (error) {
    console.error('Error saving progress:', error);
  }
}

// Auto-enroll user in a course
router.post("/enroll", async (req, res) => {
  try {
    const { userId, courseId, courseName } = req.body;

    // Course metadata
    const courseData = {
      1: { name: "Practice C++", maxTopics: 17 },
      2: { name: "Practice Python", maxTopics: 18 },
    };

    const course = courseData[courseId];
    if (!course) {
      return res.status(400).json({ error: "Invalid course" });
    }

    let record = userProgress.find(p => p.userId === userId && p.courseId === courseId);

    if (!record) {
      record = {
        userId,
        courseId,
        courseName: course.name,
        totalTopics: course.maxTopics,
        completedLessons: [],
        enrolledAt: new Date().toISOString(),
        lastAccessed: new Date().toISOString()
      };
      userProgress.push(record);
      saveProgress();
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
    };

    const course = courseData[courseId];
    if (!course || topicId < 1 || topicId > course.maxTopics) {
      return res.status(400).json({ error: "Invalid topic or course" });
    }

    // Find existing record
    let record = userProgress.find(p => p.userId === userId && p.courseId === courseId);

    if (!record) {
      // First time - enroll user in course
      record = {
        userId,
        courseId,
        courseName: course.name,
        totalTopics: course.maxTopics,
        completedLessons: [topicId],
        enrolledAt: new Date().toISOString(),
        lastAccessed: new Date().toISOString()
      };
      userProgress.push(record);
      saveProgress();
      console.log(`✅ User ${userId} enrolled in course: ${course.name}`);
    } else {
      // Update existing enrollment
      if (!record.completedLessons.includes(topicId)) {
        record.completedLessons.push(topicId);
        record.lastAccessed = new Date().toISOString();
        saveProgress();
      }
    }

    // Update streak after completing topic
    await updateUserStreak(userId);

    res.json(record);
  } catch (error) {
    console.error('Update lesson error:', error);
    res.status(500).json({ error: "Server error updating progress" });
  }
});

// Streak management for file-based storage
const streakFile = path.join(__dirname, '../data/streaks.json');

function readStreaks() {
  try {
    if (fs.existsSync(streakFile)) {
      return JSON.parse(fs.readFileSync(streakFile, 'utf8'));
    }
  } catch (error) {
    console.error('Error reading streaks:', error);
  }
  return {};
}

function writeStreaks(streaks) {
  try {
    const dataDir = path.dirname(streakFile);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.writeFileSync(streakFile, JSON.stringify(streaks, null, 2));
  } catch (error) {
    console.error('Error writing streaks:', error);
  }
}

async function updateUserStreak(userId) {
  try {
    const streaks = readStreaks();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (!streaks[userId]) {
      // First time - create streak
      streaks[userId] = {
        currentStreak: 1,
        longestStreak: 1,
        lastActivityDate: today.toISOString()
      };
    } else {
      const lastActivity = new Date(streaks[userId].lastActivityDate);
      lastActivity.setHours(0, 0, 0, 0);
      
      const daysDiff = Math.floor((today - lastActivity) / (1000 * 60 * 60 * 24));
      
      if (daysDiff === 0) {
        // Same day - no change
        return streaks[userId];
      } else if (daysDiff === 1) {
        // Consecutive day - increment streak
        streaks[userId].currentStreak += 1;
        streaks[userId].longestStreak = Math.max(streaks[userId].longestStreak, streaks[userId].currentStreak);
      } else {
        // Gap in days - reset streak
        streaks[userId].currentStreak = 1;
      }
      
      streaks[userId].lastActivityDate = today.toISOString();
    }
    
    writeStreaks(streaks);
    return streaks[userId];
  } catch (error) {
    console.error('Streak update error:', error);
  }
}

// Get user streak
router.get("/streak/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const streaks = readStreaks();
    const userStreak = streaks[userId] || { currentStreak: 0, longestStreak: 0 };
    res.json(userStreak);
  } catch (error) {
    console.error('Get streak error:', error);
    res.status(500).json({ error: "Server error getting streak" });
  }
});

// Get all enrolled courses for a user (must come before /:userId/:courseId)
router.get("/enrolled/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    console.log(`📚 Getting enrolled courses for user: ${userId}`);
    console.log(`📊 Total progress records: ${userProgress.length}`);
    
    const enrolledCourses = userProgress
      .filter(p => p.userId === userId)
      .sort((a, b) => new Date(b.lastAccessed).getTime() - new Date(a.lastAccessed).getTime());
    
    console.log(`✅ Found ${enrolledCourses.length} enrolled courses for user ${userId}`);
    res.json(enrolledCourses);
  } catch (error) {
    console.error('Get enrolled courses error:', error);
    res.status(500).json({ error: "Server error getting enrolled courses" });
  }
});

router.get("/:userId/:courseId", async (req, res) => {
  try {
    const { userId, courseId } = req.params;
    const progress = userProgress.find(p => p.userId === userId && p.courseId == courseId);
    res.json(progress || { completedLessons: [] });
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({ error: "Server error getting progress" });
  }
});

module.exports = router;