
const express = require("express");
const students = require("../data/students");
const saveStudents = students.saveStudents;

const protect = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/roleMiddleware");

const router = express.Router();

// Reusable student validation
const validateStudent = (data) => {
    const { name, email, age, course, gpa, status } = data;

    if (!name || !email || age === undefined ||
        !course || gpa === undefined || !status) {
        return "All student fields are required";
    }

    if (typeof name !== "string" || name.trim().length < 2) {
        return "Name must contain at least 2 characters";
    }

    if (!Number.isInteger(Number(age)) || Number(age) <= 0) {
        return "Age must be a positive whole number";
    }

    if (typeof gpa !== "number" && typeof gpa !== "string") {
        return "GPA must be a number";
    }

    if (String(gpa).trim() === "" ||
        !Number.isFinite(Number(gpa)) ||
        Number(gpa) < 0 || Number(gpa) > 4) {
        return "GPA must be between 0 and 4";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
        return "Invalid email format";
    }

    if (!["active", "inactive"].includes(status.toLowerCase())) {
        return "Status must be Active or Inactive";
    }

    return null;
};

// GET: Get all students and filter
router.get("/", protect, (req, res) => {
    const { name, course, status } = req.query;

    let filteredStudents = students;

    if (name) {
        filteredStudents = filteredStudents.filter(s =>
            s.name.toLowerCase().includes(name.toLowerCase())
        );
    }

    if (course) {
        filteredStudents = filteredStudents.filter(s =>
            s.course.toLowerCase().includes(course.toLowerCase())
        );
    }

    if (status) {
        filteredStudents = filteredStudents.filter(s =>
            s.status.toLowerCase() === status.toLowerCase()
        );
    }

    res.json(filteredStudents);
});

// GET: Student statistics (Admin only)
router.get("/stats", protect, authorizeAdmin, (req, res) => {
    const totalStudents = students.length;

    const averageGPA = totalStudents > 0
        ? students.reduce((sum, s) => sum + s.gpa, 0) / totalStudents
        : 0;

    const activeStudents = students.filter(
        s => s.status.toLowerCase() === "active"
    ).length;

    res.json({
        totalStudents,
        averageGPA: Number(averageGPA.toFixed(2)),
        activeStudents
    });
});

// GET: Student by ID
router.get("/:id", protect, (req, res) => {
    const id = Number(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
});

// POST: Create student (Admin only)
router.post("/", protect, authorizeAdmin, (req, res) => {
    const error = validateStudent(req.body);

    if (error) {
        return res.status(400).json({ message: error });
    }

    const { name, email, age, course, gpa, status } = req.body;
    const normalizedEmail = email.trim().toLowerCase();

    const existingStudent = students.find(
        s => s.email.toLowerCase() === normalizedEmail
    );

    if (existingStudent) {
        return res.status(409).json({
            message: "Student email already exists"
        });
    }

    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name: name.trim(),
        email: normalizedEmail,
        age: Number(age),
        course: course.trim(),
        gpa: Number(gpa),
        status: status.trim()
    };

    students.push(newStudent);
    saveStudents();

    res.status(201).json({
        message: "Student created successfully",
        student: newStudent
    });
});

// PUT: Update complete student (Admin only)
router.put("/:id", protect, authorizeAdmin, (req, res) => {
    const id = Number(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    const error = validateStudent(req.body);

    if (error) {
        return res.status(400).json({ message: error });
    }

    const { name, email, age, course, gpa, status } = req.body;
    const normalizedEmail = email.trim().toLowerCase();

    const duplicateEmail = students.find(
        s => s.email.toLowerCase() === normalizedEmail && s.id !== id
    );

    if (duplicateEmail) {
        return res.status(409).json({
            message: "Email already belongs to another student"
        });
    }

    student.name = name.trim();
    student.email = normalizedEmail;
    student.age = Number(age);
    student.course = course.trim();
    student.gpa = Number(gpa);
    student.status = status.trim();

    saveStudents();

    res.json({
        message: "Student updated successfully",
        student
    });
});

// PATCH: Update selected information (Admin only)
router.patch("/:id", protect, authorizeAdmin, (req, res) => {
    const id = Number(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    const { name, email, age, course, gpa, status } = req.body;

    if (Object.keys(req.body).length === 0) {
        return res.status(400).json({
            message: "Provide at least one field to update"
        });
    }

    if (email !== undefined) {
        if (typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            return res.status(400).json({ message: "Invalid email format" });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const duplicateEmail = students.find(
            s => s.email.toLowerCase() === normalizedEmail && s.id !== id
        );

        if (duplicateEmail) {
            return res.status(409).json({
                message: "Email already belongs to another student"
            });
        }

        student.email = normalizedEmail;
    }

    if (name !== undefined) {
        if (typeof name !== "string" || name.trim().length < 2) {
            return res.status(400).json({ message: "Invalid name" });
        }
        student.name = name.trim();
    }

    if (age !== undefined) {
        if (!Number.isInteger(Number(age)) || Number(age) <= 0) {
            return res.status(400).json({ message: "Invalid age" });
        }
        student.age = Number(age);
    }

    if (course !== undefined) {
        if (typeof course !== "string" || !course.trim()) {
            return res.status(400).json({ message: "Invalid course" });
        }
        student.course = course.trim();
    }

    if (gpa !== undefined) {
        if (String(gpa).trim() === "" ||
            !Number.isFinite(Number(gpa)) ||
            Number(gpa) < 0 || Number(gpa) > 4) {
            return res.status(400).json({ message: "GPA must be between 0 and 4" });
        }
        student.gpa = Number(gpa);
    }

    if (status !== undefined) {
        if (typeof status !== "string" ||
            !["active", "inactive"].includes(status.toLowerCase())) {
            return res.status(400).json({ message: "Invalid status" });
        }
        student.status = status.trim();
    }

    saveStudents();

    res.json({
        message: "Student updated successfully",
        student
    });
});

// DELETE: Delete student (Admin only)
router.delete("/:id", protect, authorizeAdmin, (req, res) => {
    const id = Number(req.params.id);
    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    students.splice(index, 1);
    saveStudents();

    res.json({ message: "Student deleted successfully" });
});

module.exports = router;
