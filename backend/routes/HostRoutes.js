const express = require("express");
const fetchGuestRequests = require("../controllers/HostRequest");
const { findGuestProfile } = require("../controllers/GuestRequest");
const updateStatus = require("../controllers/UpdateStatus");

const router = express.Router();

// Get all requests for host
router.get("/request", fetchGuestRequests);

// Get guest profile
router.get("/guestProfile", findGuestProfile);

// Approve / Reject request
router.post("/approval",updateStatus);

module.exports = router;
