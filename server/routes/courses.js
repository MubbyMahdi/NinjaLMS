const express = require("express");
const Course = require("../models/Course");
const protect = require("../middleware/auth");

const router = express.Router();

// Only logged-in users can view courses.
router.get("/", protect, async (req, res) => {
  try {
    const courses = await Course.find().sort({ id: 1 }).select("-__v");

    res.json({ courses });
  } catch (error) {
    console.error("Get courses error:", error);

    res.status(500).json({
      message: "Could not load courses.",
    });
  }
});

module.exports = router;
