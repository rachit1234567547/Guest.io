const mongoose = require("mongoose");

const GuestRequestSchema = new mongoose.Schema({
  ownerEmail: { type: String, required: true },
  guestEmail: { type: String, required: true },
  houseId: { type: mongoose.Schema.Types.ObjectId, ref: "House", required: false },

  selfie: { type: String, required: true }, // Base64 image

  checkIn: { type: Date, required: true },
  checkOut: { type: Date, required: true },

  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },

  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("guestrequests", GuestRequestSchema);
