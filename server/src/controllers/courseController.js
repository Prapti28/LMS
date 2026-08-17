const Course = require("../models/Course");

// Create Course
const createCourse = async (req, res) => {
    try {
        const { title, description, category, price, duration } = req.body;

        if (!title || !description || !category || !duration) {
            return res.status(400).json({
                message: "Title, description, category and duration are required"
            });
        }

        const course = await Course.create({
            title,
            description,
            instructor: req.user.id,
            category,
            price: price || 0,
            duration
        });

        res.status(201).json({
            message: "Course created successfully",
            course
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to create course",
            error: error.message
        });
    }
};

// Get All Courses
const getCourses = async (req, res) => {
    try {
        const courses = await Course.find()
            .populate("instructor", "name email");

        res.json(courses);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch courses",
            error: error.message
        });
    }
};

// Get Single Course
const getCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id)
            .populate("instructor", "name email");

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.json(course);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch course",
            error: error.message
        });
    }
};

// Update Course
const updateCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        if (course.instructor.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can only update your own courses"
            });
        }

        const updatedCourse = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.json({
            message: "Course updated successfully",
            course: updatedCourse
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update course",
            error: error.message
        });
    }
};

// Delete Course
const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        if (course.instructor.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can only delete your own courses"
            });
        }

        await Course.findByIdAndDelete(req.params.id);

        res.json({
            message: "Course deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete course",
            error: error.message
        });
    }
};

module.exports = {
    createCourse,
    getCourses,
    getCourse,
    updateCourse,
    deleteCourse
};