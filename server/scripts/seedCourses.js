require("dotenv").config();

const mongoose = require("mongoose");
const Course = require("../models/Course");

const courses = [
  {
    id: 1,
    title: "React for Beginners",
    category: "Development",
    instructor: "Mubarak Mahmoud",
    description:
      "Learn React fundamentals, components, props, state, and how to build interactive web applications.",
    color: "#e8e7ff",
    icon: "⚛️",
    lessons: [
      {
        id: 101,
        title: "Introduction to React",
        duration: "8 min",
        content:
          "React is a JavaScript library for building user interfaces. It lets you create reusable components that update when your data changes.",
      },
      {
        id: 102,
        title: "Understanding Components",
        duration: "12 min",
        content:
          "Components are reusable pieces of your interface. A component can contain HTML-like JSX, JavaScript logic, and other components.",
      },
      {
        id: 103,
        title: "Props and Data",
        duration: "15 min",
        content:
          "Props allow a parent component to pass information to a child component. They help you reuse components with different data.",
      },
      {
        id: 104,
        title: "State with useState",
        duration: "18 min",
        content:
          "The useState hook lets a component remember information, such as a selected course or whether a lesson is complete.",
      },
    ],
  },
  {
    id: 2,
    title: "UI/UX Design Fundamentals",
    category: "Design",
    instructor: "Mubarak Mahmoud",
    description:
      "Explore visual design, user experience, layouts, colors, and accessible interfaces.",
    color: "#ffe9d8",
    icon: "🎨",
    lessons: [
      {
        id: 201,
        title: "What is UI/UX?",
        duration: "10 min",
        content:
          "UI focuses on the interface people see and interact with. UX focuses on the overall experience of using a product.",
      },
      {
        id: 202,
        title: "Color and Typography",
        duration: "14 min",
        content:
          "Learn how color, font choice, contrast, and spacing help make interfaces clear and readable.",
      },
      {
        id: 203,
        title: "Designing User Flows",
        duration: "16 min",
        content:
          "A user flow describes the steps someone takes to complete a task in your application.",
      },
    ],
  },
  {
    id: 3,
    title: "JavaScript Mastery",
    category: "Development",
    instructor: "Mubarak Mahmoud",
    description:
      "Strengthen your JavaScript skills through variables, functions, arrays, objects, and practical examples.",
    color: "#fff2bf",
    icon: "💻",
    lessons: [
      {
        id: 301,
        title: "JavaScript Fundamentals",
        duration: "10 min",
        content:
          "JavaScript adds logic and interactivity to websites. Start with variables, data types, operators, and expressions.",
      },
      {
        id: 302,
        title: "Functions and Arrays",
        duration: "18 min",
        content:
          "Functions package reusable logic. Arrays store ordered collections of values that you can iterate over and transform.",
      },
    ],
  },
  {
    id: 4,
    title: "Data Analysis Basics",
    category: "Data",
    instructor: "Mubarak Mahmoud",
    description:
      "Discover how to organize, examine, and interpret data to answer useful questions.",
    color: "#d9f7e9",
    icon: "📊",
    lessons: [
      {
        id: 401,
        title: "Introduction to Data",
        duration: "9 min",
        content:
          "Data analysis begins by asking a question, collecting relevant information, and checking its quality.",
      },
      {
        id: 402,
        title: "Understanding Charts",
        duration: "13 min",
        content:
          "Bar charts compare categories, line charts show changes over time, and scatter plots help reveal relationships.",
      },
    ],
  },
];

async function seedCourses() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    for (const course of courses) {
      await Course.findOneAndUpdate(
        { id: course.id },
        { $set: course },
        {
          upsert: true,
          new: true,
          runValidators: true,
          setDefaultsOnInsert: true,
        },
      );

      console.log(`Saved: ${course.title}`);
    }

    // Give the existing HTML test course ID 5, if it exists.
    await Course.updateOne(
      { title: "HTML Fundamentals", id: { $exists: false } },
      { $set: { id: 5 } },
    );

    const total = await Course.countDocuments();

    console.log("Course migration completed!");
    console.log(`Total courses in MongoDB: ${total}`);
  } catch (error) {
    console.error("Migration failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedCourses();
