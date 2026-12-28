const express = require("express");
const router = express.Router();

const protect = require("../middlewares/authMiddleware");

const {
    createAddress,
    getMyAddresses,
    getAddressById,
    updateAddress,
    deleteAddress
} = require("../controllers/addressController");

// Create an address
router.post("/", protect, createAddress);

// Get all my addresses
router.get("/", protect, getMyAddresses);

// Get one address
router.get("/:id", protect, getAddressById);

// Update an address
router.put("/:id", protect, updateAddress);

// Delete an address
router.delete("/:id", protect, deleteAddress);

module.exports = router;