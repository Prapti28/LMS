const express = require("express");

const {
    createCourse,
    getCourses,
    getCourse,
    updateCourse,
    deleteCourse
} = require("../controllers/courseController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const router = express.Router();

// Anyone can view all courses
router.get("/", getCourses);

// Anyone can view a single course
router.get("/:id", getCourse);

// Only teachers can create courses
router.post(
    "/",
    protect,
    allowRoles("teacher"),
    createCourse
);

// Only teachers can update courses
router.put(
    "/:id",
    protect,
    allowRoles("teacher"),
    updateCourse
);

// Only teachers can delete courses
router.delete(
    "/:id",
    protect,
    allowRoles("teacher"),
    deleteCourse
);

module.exports = router;