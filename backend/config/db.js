const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "Guest_io",
    });
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("Database error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
