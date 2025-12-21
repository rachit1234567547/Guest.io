const mongoose = require("mongoose");

const HouseSchema = new mongoose.Schema(
  {
    owner: {
      name: {
        type: String,
        required: true,
        trim: true,
      },
      profession: {
        type: String,
        required: true,
        trim: true,
      },
      gender: {
        type: String,
        enum: ["male", "female", "other"],
        required: true,
      },
      age: {
        type: Number,
        required: true,
        min: 18,
      },
      contact: {
        number: {
          type: String,
          required: true,
        },
        email: {
          type: String,
          required: true,
          lowercase: true,
        },
      },
    },

    address: {
      street: {
        type: String,
        required: true,
      },
      city: {
        type: String,
        required: true,
      },
      state: {
        type: String,
        required: true,
      },
      pincode: {
        type: String,
        required: true,
      },
      country: {
        type: String,
        required: true,
      },
      latitude: {
        type: Number,
        required: true,
      },
      longitude: {
        type: Number,
        required: true,
      },

      // 🌍 For Google Maps / Geo Queries
     
    },

    services: {
      food: {
        type: Boolean,
        default: false,
      },
      bedroom: {
        type: Boolean,
        default: false,
      },
      kitchen: {
        type: Boolean,
        default: false,
      },
    },

    serviceType: {
      mode: {
        type: String,
        enum: ["free", "paid"],
        required: true,
      },
    },

    // 📸 Image (Cloudinary / Local)
    housePhoto: {
      type: String, // store image URL
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

/* 🔍 Geo Index for Map Queries */
HouseSchema.index({ "address.location": "2dsphere" });

module.exports = mongoose.model("House", HouseSchema);
