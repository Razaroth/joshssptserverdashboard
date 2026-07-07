const express = require('express');
const { requireAuth } = require('../auth/authMiddleware');
const { getStats } = require('../services/systemMonitor');
const router = express.Router();

router.get('/', requireAuth, (_req, res) => {
  res.json({ status: 'ok', ...getStats() });
});

module.exports = router;
