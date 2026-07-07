require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const fs = require('fs');
const config = require('./config/configStore');

const authRoutes = require('./routes/authRoutes');
const healthRoutes = require('./routes/healthRoutes');
const historyRoutes = require('./routes/historyRoutes');
const configRoutes = require('./routes/configRoutes');

const app = express();

// Security headers
app.use(helmet());

// CORS — only allow configured origins
const allowedOrigins = config.get('allowedOrigins');
app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      cb(new Error('Not allowed by CORS'));
    },
    credentials: true
  })
);

// Strict rate limit on the login endpoint
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { error: 'Too many login attempts — please wait before trying again.' },
  standardHeaders: true,
  legacyHeaders: false
});

app.use(express.json({ limit: '512kb' }));

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/health', healthRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/config', configRoutes);

// Health ping — no auth required
app.get('/api/ping', (_req, res) => res.json({ pong: true, ts: Date.now() }));

// ─── Serve built frontend ─────────────────────────────────────────────────────
// When the frontend has been built (npm run build inside /frontend),
// the backend serves it at / so there is only one port to access over Radmin VPN.
const FRONTEND_DIST = path.resolve(__dirname, '../../frontend/dist');
if (fs.existsSync(FRONTEND_DIST)) {
  app.use(express.static(FRONTEND_DIST));
  // All non-API routes fall through to index.html (React client-side routing)
  app.get('*', (_req, res) => {
    res.sendFile(path.join(FRONTEND_DIST, 'index.html'));
  });
}

module.exports = app;
