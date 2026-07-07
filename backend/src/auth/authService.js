const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const logger = require('../utils/logger');

function getCredentials() {
  return {
    username: process.env.DASHBOARD_USERNAME || 'admin',
    passwordHash: process.env.DASHBOARD_PASSWORD_HASH || ''
  };
}

async function validateLogin(username, password) {
  const creds = getCredentials();

  if (!creds.passwordHash) {
    logger.warn('No password hash configured. Run "npm run setup" to set credentials.');
    return false;
  }

  if (username !== creds.username) return false;

  return bcrypt.compare(password, creds.passwordHash);
}

function createToken(username) {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET is not set in environment');

  return jwt.sign(
    { username },
    secret,
    { expiresIn: '24h' }
  );
}

function verifyToken(token) {
  const secret = process.env.JWT_SECRET;
  if (!secret) return null;
  try {
    return jwt.verify(token, secret);
  } catch {
    return null;
  }
}

module.exports = { validateLogin, createToken, verifyToken };
