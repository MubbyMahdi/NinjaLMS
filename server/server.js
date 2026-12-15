require("dotenv").config();

const cookieParser = require("cookie-parser");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const progressRoutes = require("./routes/progress");
const adminRoutes = require("./routes/admin");
const adminCoursesRoutes = require("./routes/adminCourses");
const coursesRoutes = require("./routes/courses");

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "https://ninjalms-frontend.onrender.com"],
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/admin/courses", adminCoursesRoutes);
app.use("/api/courses", coursesRoutes);

app.get("/", (req, res) => {
  res.send("Ninja LMS API is running!");
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(process.env.PORT || 5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });
