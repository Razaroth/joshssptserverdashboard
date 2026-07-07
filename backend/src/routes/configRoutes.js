const express = require('express');
const { requireAuth } = require('../auth/authMiddleware');
const configStore = require('../config/configStore');
const { updateLogPath } = require('../watchers/logWatcher');
const router = express.Router();

const ALLOWED_KEYS = ['sptLogPath', 'historyLimit', 'systemMonitorInterval'];

router.get('/', requireAuth, (_req, res) => {
  const cfg = configStore.getAll();
  res.json({
    sptLogPath: cfg.sptLogPath || '',
    historyLimit: cfg.historyLimit,
    systemMonitorInterval: cfg.systemMonitorInterval
  });
});

router.put('/', requireAuth, (req, res) => {
  const updates = req.body || {};

  for (const key of Object.keys(updates)) {
    if (!ALLOWED_KEYS.includes(key)) continue;
    const val = updates[key];

    if (key === 'sptLogPath') {
      updateLogPath(String(val));
    } else {
      configStore.set(key, val);
    }
  }

  res.json({ success: true });
});

module.exports = router;
