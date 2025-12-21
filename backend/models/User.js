const mongoose = require("mongoose");


const userSchema = new mongoose.Schema({
  name: String,

  email: {
    type: String,
    unique: true,
    required: true
  },

  contact_number: {
    type: String,
    unique: true,
    required: true
  },

  adhar_number: {
    type: String,
    unique: true,
    required: false  
  },
  passport_number: {
  type: String,
  unique: true,
  required: false
},
  password: String
});




module.exports = mongoose.model("users", userSchema);
