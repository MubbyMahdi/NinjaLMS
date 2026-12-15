const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  duration: {
    type: String,
    default: "10 min",
  },
  content: {
    type: String,
    default: "",
  },
});

const courseSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      unique: true,
      sparse: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
    },
    instructor: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    color: {
      type: String,
      default: "#e8e7ff",
    },
    icon: {
      type: String,
      default: "📚",
    },
    lessons: {
      type: [lessonSchema],
      default: [],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Course", courseSchema);
