const express = require("express");
const router = express.Router();
const authorizePermission = require("../middlewares/roleMiddleware");

const { registerUser, loginUser,getMyProfile,getAllUsers} = require("../controllers/userController");
const protect = require ("../middlewares/authMiddleware")
// User registration
router.post("/register", registerUser);
router.post ("/login", loginUser);
router.get("/me",protect, getMyProfile);
router.get("/", protect, authorizePermission("users:read"), getAllUsers )

module.exports = router;