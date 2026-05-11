const jwt = require('jsonwebtoken');
const { JWT_SECRET, JWT_EXPIRE } = require('../config/config');

/**
 * generateToken - Create a signed JWT
 * @param {string} userId - MongoDB _id of the user
 * @param {string} role - farmer | buyer | transport | admin
 * @returns {string} signed JWT token
 */
const generateToken = (userId, role) => {
  return jwt.sign({ id: userId, role }, JWT_SECRET, { expiresIn: JWT_EXPIRE });
};

/**
 * verifyToken - Verify and decode a JWT
 * @param {string} token - Raw JWT string
 * @returns {object} decoded payload { id, role, iat, exp }
 * @throws {Error} if invalid or expired
 */
const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};

module.exports = { generateToken, verifyToken };
