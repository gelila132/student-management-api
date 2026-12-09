
const express = require("express");
const router = express.Router();

const { register, login } = require("../controllers/authController");
const protect = require("../middleware/authMiddleware");

router.post("/register", register);
router.post("/login", login);

// Protected route
router.get("/me", protect, (req, res) => {
    res.json({
        message: "Your profile information",
        user: req.user
    });
});
// Logout user
router.post("/logout", protect, (req, res) => {
    res.json({
        message: "Logout successful. Please remove your token."
    });
});
module.exports = router;
