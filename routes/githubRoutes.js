const express = require("express");

const router = express.Router();

const {
  analyzeProfile,
  getAllProfiles,
  getProfileByUsername
} = require("../controllers/githubController");

// Analyze GitHub profile and save to database
router.post("/analyze/:username", analyzeProfile);

// Get all analyzed profiles
router.get("/profiles", getAllProfiles);

// Get single profile by username
router.get("/profiles/:username", getProfileByUsername);

module.exports = router;