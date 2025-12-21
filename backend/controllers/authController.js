const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    console.log("Registration data received:", req.body);
    const { name, mobile, email, adhar, passport, password } = req.body;
    if(mobile === undefined || mobile === null || mobile === ""){
      return  res.status(400).json({ message: "Mobile number is required" });
    } 
    const userExist = await User.findOne({ email });
    
    if (userExist) return res.status(400).json({ message: "User already exists" });
    

    const hashedPassword = await bcrypt.hash(password, 10);
    

  const user = new User({
  name,
  email,
  contact_number: mobile,
  adhar_number: adhar,
  passport_number: passport || undefined, // ✅ SAFE
  password: hashedPassword
});


    await user.save();  
    console.log("User created:", user);
    res.json({ message: "User registered successfully", user });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
   
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });
   
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "12h"
    });
  
    res.json({ message: "Login successful", token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getProfile = async (req, res) => {
  try {
    const { email } = req.query;
    console.log("Fetching profile for user:", email);
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    } 
    console.log("User profile fetched:", user);
    res.json(user);
  }
  catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).json({ error: "Failed to fetch profile" });
  } 
};
