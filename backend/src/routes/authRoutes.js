const express = require('express');
const { validateLogin, createToken } = require('../auth/authService');
const router = express.Router();

router.post('/login', async (req, res) => {
  const { username, password } = req.body || {};

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  try {
    const valid = await validateLogin(username, password);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = createToken(username);
    res.json({ token, username });
  } catch {
    res.status(500).json({ error: 'Authentication error' });
  }
});

module.exports = router;
