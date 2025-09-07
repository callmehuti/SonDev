const mongoose = require("mongoose");
const userSchema = mongoose.Schema({
  userName: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  fullName: {
    type: String,
  },
});

module.exports = mongoose.model("users", userSchema);

// CREATE TABLE ...

// SELECT * ...
