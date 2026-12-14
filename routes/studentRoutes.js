
const express = require("express");
const prisma = require("../config/prisma");
const authenticateToken = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

// ======================================
// 1. GET ALL STUDENTS
// Any logged-in user can view students
// ======================================
router.get("/", authenticateToken, async (req, res) => {
    try {
        const students = await prisma.student.findMany();

        res.status(200).json({
            message: "Students retrieved successfully",
            students
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to retrieve students"
        });
    }
});


// ======================================
// 2. SEARCH AND FILTER STUDENTS
// Any logged-in user can search
// ======================================
router.get("/search", authenticateToken, async (req, res) => {
    try {
        const { name, department, age } = req.query;

        const students = await prisma.student.findMany({
            where: {
                ...(name && {
                    name: {
                        contains: name,
                        mode: "insensitive"
                    }
                }),

                ...(department && {
                    department: {
                        contains: department,
                        mode: "insensitive"
                    }
                }),

                ...(age && {
                    age: Number(age)
                })
            }
        });

        res.status(200).json({
            message: "Search completed successfully",
            count: students.length,
            students
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Search failed"
        });
    }
});


// ======================================
// 3. GET STUDENT STATISTICS
// Only admin can access
// ======================================
router.get("/stats", authenticateToken, adminOnly, async (req, res) => {
    try {
        const totalStudents = await prisma.student.count();

        const departments = await prisma.student.groupBy({
            by: ["department"],
            _count: {
                id: true
            }
        });

        res.status(200).json({
            message: "Statistics retrieved successfully",
            totalStudents,
            departments
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to retrieve statistics"
        });
    }
});


// ======================================
// 4. GET STUDENT BY ID
// Any logged-in user can view
// ======================================
router.get("/:id", authenticateToken, async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const student = await prisma.student.findUnique({
            where: { id }
        });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student retrieved successfully",
            student
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to retrieve student"
        });
    }
});


// ======================================
// 5. ADD NEW STUDENT
// Only admin can add students
// ======================================
router.post("/", authenticateToken, adminOnly, async (req, res) => {
    try {
        const { name, email, age, department } = req.body;

        // Check required fields
        if (!name || !email || age === undefined || !department) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Validate email
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                message: "Invalid email address"
            });
        }

        // Validate age
        if (!Number.isInteger(Number(age)) || Number(age) <= 0) {
            return res.status(400).json({
                message: "Age must be a positive whole number"
            });
        }

        // Create student in database
        const student = await prisma.student.create({
            data: {
                name,
                email,
                age: Number(age),
                department
            }
        });

        res.status(201).json({
            message: "Student added successfully",
            student
        });

    } catch (error) {
        console.error(error);

        if (error.code === "P2002") {
            return res.status(409).json({
                message: "A student with this email already exists"
            });
        }

        res.status(500).json({
            message: "Failed to add student"
        });
    }
});


// ======================================
// 6. UPDATE STUDENT
// Only admin can update students
// ======================================
router.put("/:id", authenticateToken, adminOnly, async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { name, email, age, department } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        if (!name && !email && age === undefined && !department) {
            return res.status(400).json({
                message: "Provide at least one field to update"
            });
        }

        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                message: "Invalid email address"
            });
        }

        if (age !== undefined &&
            (!Number.isInteger(Number(age)) || Number(age) <= 0)) {
            return res.status(400).json({
                message: "Age must be a positive whole number"
            });
        }

        const student = await prisma.student.update({
            where: { id },
            data: {
                ...(name !== undefined && { name }),
                ...(email !== undefined && { email }),
                ...(age !== undefined && { age: Number(age) }),
                ...(department !== undefined && { department })
            }
        });

        res.status(200).json({
            message: "Student updated successfully",
            student
        });

    } catch (error) {
        console.error(error);

        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        if (error.code === "P2002") {
            return res.status(409).json({
                message: "A student with this email already exists"
            });
        }

        res.status(500).json({
            message: "Failed to update student"
        });
    }
});


// ======================================
// 7. DELETE STUDENT
// Only admin can delete students
// ======================================
router.delete("/:id", authenticateToken, adminOnly, async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        await prisma.student.delete({
            where: { id }
        });

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        console.error(error);

        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(500).json({
            message: "Failed to delete student"
        });
    }
});

module.exports = router;
