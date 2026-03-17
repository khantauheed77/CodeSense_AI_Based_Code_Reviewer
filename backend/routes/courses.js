const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

// Get all courses
router.get("/", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

// Get course by id
router.get("/:id", async (req, res) => {
  const course = await Course.findById(req.params.id);
  res.json(course);
});

// Create course
router.post("/", async (req, res) => {
  const course = await Course.create(req.body);
  res.json(course);
});

module.exports = router;