const express = require("express");
const router = express.Router();

const { registerUser, loginUser,getMyProfile} = require("../controllers/userController");
const protect = require ("../middlewares/authMiddleware")
// User registration
router.post("/register", registerUser);
router.post ("/login", loginUser);
router.get("/me",protect, getMyProfile);

module.exports = router;