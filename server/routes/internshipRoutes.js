
const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createInternship,
    getInternships,
    updateInternship,
    getDashboardStats,
    searchInternships,
} = require("../controllers/internshipController");

// Create internship
router.post("/", protect, createInternship);

// Get all internships
router.get("/", protect, getInternships);
router.get("/stats", protect, getDashboardStats);
router.get("/search", protect, searchInternships);
// Update internship
router.put("/:id", protect, updateInternship);

module.exports = router;
