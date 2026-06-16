const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    password: { type: String, required: true },
  },
  { strict: true },
);

const User = mongoose.model("User", UserSchema);

// Safe: rounds = 12
function hashPassword(password) {
  return bcrypt.hashSync(password, 12);
}

// Safe: algorithm HS256
function generateToken(user) {
  return jwt.sign(user, process.env.JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: "1h",
  });
}

module.exports = { hashPassword, generateToken, User };
