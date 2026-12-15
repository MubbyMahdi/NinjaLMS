const express = require("express");
const User = require("../models/User");
const Course = require("../models/Course");
const protect = require("../middleware/auth");

const router = express.Router();

// Get the logged-in student's progress
router.get("/", protect, async (req, res) => {
  try {
    res.json({
      completedLessons: req.user.completedLessons,
    });
  } catch (error) {
    console.error("Get progress error:", error);

    res.status(500).json({
      message: "Could not retrieve learning progress.",
    });
  }
});

// Save a completed lesson
router.patch("/complete", protect, async (req, res) => {
  try {
    const { lessonId } = req.body;

    // Validate lesson ID format
    if (!Number.isSafeInteger(lessonId)) {
      return res.status(400).json({
        message: "Invalid lesson ID.",
      });
    }

    // Check whether this lesson exists in MongoDB
    const lessonExists = await Course.exists({
      "lessons.id": lessonId,
    });

    if (!lessonExists) {
      return res.status(404).json({
        message: "Lesson not found.",
      });
    }

    // Save progress without creating duplicates
    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        $addToSet: {
          completedLessons: lessonId,
        },
      },
      { new: true },
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    res.json({
      message: "Lesson progress saved successfully.",
      completedLessons: user.completedLessons,
    });
  } catch (error) {
    console.error("Complete lesson error:", error);

    res.status(500).json({
      message: "Could not save lesson progress.",
    });
  }
});

module.exports = router;
