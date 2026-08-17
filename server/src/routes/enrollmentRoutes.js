const express = require("express");

const {
    enrollInCourse,
    getMyEnrollments,
    completeEnrollment
} = require("../controllers/enrollmentController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const router = express.Router();

// Student enrolls in a course
router.post(
    "/",
    protect,
    allowRoles("student"),
    enrollInCourse
);

// Student views their enrolled courses
router.get(
    "/my",
    protect,
    allowRoles("student"),
    getMyEnrollments
);

// Student marks a course as completed
router.put(
    "/:id/complete",
    protect,
    allowRoles("student"),
    completeEnrollment
);

module.exports = router;