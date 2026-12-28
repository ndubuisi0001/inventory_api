const express = require("express");
const router = express.Router();

const protect = require("../middlewares/authMiddleware");
const authorizePermission = require("../middlewares/roleMiddleware");

const {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
} = require("../controllers/categoryController");

// Create category (Admin only)
router.post("/", protect, authorizePermission("categories:create"), createCategory);

// Get all categories
router.get("/", getAllCategories);

// Get category by ID
router.get("/:id", getCategoryById);

// Update category (Admin only)
router.put("/:id", protect, authorizePermission("categories:update"), updateCategory);

// Delete category (Admin only)
router.delete("/:id", protect, authorizePermission("categories:delete"), deleteCategory);

module.exports = router;