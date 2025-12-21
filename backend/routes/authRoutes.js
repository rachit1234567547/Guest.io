const express = require("express");

const { register, login, getProfile } = require("../controllers/authController");
const {SendOTP,VerifyOTP} = require("../controllers/ContactAuth");
const authMiddleware= require("../middleware/authMiddleware");
const GetHouses = require("../controllers/GetHouses");
const CreateGuestRequest = require("../controllers/GuestRequest")
const fetchGuestRequests = require("../controllers/HostRequest");


const router = express.Router();


router.post("/register", register);
router.post("/login", login);
router.post("/sendOTP", SendOTP);
router.post("/verify_email", VerifyOTP);
router.get("/profile", getProfile);
router.get("/houses", authMiddleware,GetHouses);

module.exports = router;
