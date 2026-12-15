const express = require("express");
const User = require("../models/User");
const protect = require("../middleware/auth");
const adminOnly = require("../middleware/admin");
const Course = require("../models/Course");

const router = express.Router();

// Admin dashboard statistics
router.get("/overview", async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({
      role: "student",
    });

    const totalCourses = await Course.countDocuments();

    const students = await User.find({
      role: "student",
    });

    const totalCompletedLessons = students.reduce(
      (total, student) => total + student.completedLessons.length,
      0,
    );

    res.json({
      totalStudents,
      totalCourses,
      totalCompletedLessons,
    });
  } catch (error) {
    console.error("Admin overview error:", error);

    res.status(500).json({
      message: "Could not load admin overview.",
    });
  }
});

// Get all registered students
router.get("/students", protect, adminOnly, async (req, res) => {
  try {
    const students = await User.find({
      role: "student",
    })
      .select("name email completedLessons createdAt")
      .sort({ createdAt: -1 });

    res.json({
      students: students.map((student) => ({
        id: student._id,
        name: student.name,
        email: student.email,
        completedLessons: student.completedLessons,
        completedLessonCount: student.completedLessons.length,
        joinedAt: student.createdAt,
      })),
    });
  } catch (error) {
    res.status(500).json({
      message: "Could not retrieve students.",
    });
  }
});

module.exports = router;
