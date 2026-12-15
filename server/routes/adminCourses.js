const express = require("express");
const Course = require("../models/Course");
const protect = require("../middleware/auth");
const adminOnly = require("../middleware/admin");

const router = express.Router();

// All routes require admin authentication
router.use(protect, adminOnly);

// GET: Retrieve all courses
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });

    res.json({ courses });
  } catch (error) {
    res.status(500).json({
      message: "Could not retrieve courses.",
    });
  }
});

// POST: Create a course
router.post("/", async (req, res) => {
  try {
    const { title, category, instructor, description, color, icon, lessons } =
      req.body;

    if (!title || !category || !instructor || !description) {
      return res.status(400).json({
        message: "Please provide all required course details.",
      });
    }

    const course = await Course.create({
      title,
      category,
      instructor,
      description,
      color,
      icon,
      lessons: lessons || [],
    });

    res.status(201).json({
      message: "Course created successfully!",
      course,
    });
  } catch (error) {
    res.status(500).json({
      message: "Could not create course.",
    });
  }
});

// PUT: Update a course
router.put("/:id", async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!course) {
      return res.status(404).json({
        message: "Course not found.",
      });
    }

    res.json({
      message: "Course updated successfully!",
      course,
    });
  } catch (error) {
    res.status(400).json({
      message: "Could not update course.",
    });
  }
});

// DELETE: Delete a course
router.delete("/:id", async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found.",
      });
    }

    res.json({
      message: "Course deleted successfully!",
    });
  } catch (error) {
    res.status(400).json({
      message: "Could not delete course.",
    });
  }
});

module.exports = router;
