const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");

// Enroll in a course
const enrollInCourse = async (req, res) => {
    try {
        const { courseId } = req.body;

        if (!courseId) {
            return res.status(400).json({
                message: "Course ID is required"
            });
        }

        const course = await Course.findById(courseId);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        const existingEnrollment = await Enrollment.findOne({
            student: req.user.id,
            course: courseId
        });

        if (existingEnrollment) {
            return res.status(400).json({
                message: "Already enrolled in this course"
            });
        }

        const enrollment = await Enrollment.create({
            student: req.user.id,
            course: courseId
        });

        res.status(201).json({
            message: "Enrolled successfully",
            enrollment
        });
    } catch (error) {
        res.status(500).json({
            message: "Enrollment failed",
            error: error.message
        });
    }
};

// Get student's enrolled courses
const getMyEnrollments = async (req, res) => {
    try {
        const enrollments = await Enrollment.find({
            student: req.user.id
        }).populate("course");

        res.json(enrollments);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch enrollments",
            error: error.message
        });
    }
};

// Mark enrollment as completed
const completeEnrollment = async (req, res) => {
    try {
        const enrollment = await Enrollment.findOne({
            _id: req.params.id,
            student: req.user.id
        });

        if (!enrollment) {
            return res.status(404).json({
                message: "Enrollment not found"
            });
        }

        enrollment.status = "completed";
        await enrollment.save();

        res.json({
            message: "Course marked as completed",
            enrollment
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update enrollment",
            error: error.message
        });
    }
};

module.exports = {
    enrollInCourse,
    getMyEnrollments,
    completeEnrollment
};