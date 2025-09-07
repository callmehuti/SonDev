const jwt = require("jsonwebtoken");

const expiresIn = 7 * 24 * 60 * 60;

const generateToken = (body) => {
  return jwt.sign(body, process.env.JWT_KEY, { expiresIn });
};

module.exports = { generateToken };
