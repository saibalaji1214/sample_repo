const express = require("express");
const router = express.Router();
const CourseModel = require("../models/course_model");
const protectedRoute = require("../middleware/protectedResource");

// Get all courses
router.get("/courses", async (req, res) => {
  try {
    const courses = await CourseModel.find().select("-modules");
    res.status(200).json(courses);
  } catch (error) {
    console.error("Error fetching courses:", error);
    res.status(500).json({ error: "Failed to fetch courses" });
  }
});

// Get single course with full content
router.get("/courses/:id", async (req, res) => {
  try {
    const course = await CourseModel.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }
    res.status(200).json(course);
  } catch (error) {
    console.error("Error fetching course:", error);
    res.status(500).json({ error: "Failed to fetch course" });
  }
});

// Enroll in a course
router.post("/courses/:id/enroll", protectedRoute, async (req, res) => {
  try {
    const courseId = req.params.id;
    const userId = req.user._id;

    const course = await CourseModel.findById(courseId);
    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    // Check if already enrolled
    if (course.enrolledUsers.includes(userId)) {
      return res.status(400).json({ error: "Already enrolled in this course" });
    }

    course.enrolledUsers.push(userId);
    await course.save();

    res.status(200).json({ message: "Successfully enrolled in course", course });
  } catch (error) {
    console.error("Error enrolling in course:", error);
    res.status(500).json({ error: "Failed to enroll in course" });
  }
});

// Get user's enrolled courses
router.get("/my-courses", protectedRoute, async (req, res) => {
  try {
    const userId = req.user._id;
    const courses = await CourseModel.find({ enrolledUsers: userId });
    res.status(200).json(courses);
  } catch (error) {
    console.error("Error fetching enrolled courses:", error);
    res.status(500).json({ error: "Failed to fetch enrolled courses" });
  }
});

// Create a new course (admin)
router.post("/courses", async (req, res) => {
  try {
    const course = new CourseModel(req.body);
    await course.save();
    res.status(201).json({ message: "Course created successfully", course });
  } catch (error) {
    console.error("Error creating course:", error);
    res.status(500).json({ error: "Failed to create course" });
  }
});

module.exports = router;
