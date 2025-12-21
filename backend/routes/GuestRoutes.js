const express = require("express");
const authMiddleware= require("../middleware/authMiddleware");
const {CreateGuestRequest, createHouse} = require("../controllers/GuestRequest")




const router = express.Router();

router.post("/request", authMiddleware, CreateGuestRequest);
router.post("/request/createHouse",createHouse);

module.exports = router;
