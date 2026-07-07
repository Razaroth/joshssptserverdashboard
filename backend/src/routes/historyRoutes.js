const express = require('express');
const { requireAuth } = require('../auth/authMiddleware');
const { getEvents, getConsoleLines } = require('../services/historyStore');
const router = express.Router();

router.get('/events', requireAuth, (req, res) => {
  const limit = Math.min(parseInt(req.query.limit, 10) || 100, 500);
  res.json(getEvents(limit));
});

router.get('/console', requireAuth, (req, res) => {
  const limit = Math.min(parseInt(req.query.limit, 10) || 200, 1000);
  res.json(getConsoleLines(limit));
});

module.exports = router;
