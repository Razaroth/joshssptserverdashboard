const fs = require('fs');
const path = require('path');
const defaults = require('./defaultConfig');

const CONFIG_PATH = path.join(__dirname, '../../data/config.json');

let config = { ...defaults };

function ensureDir() {
  const dir = path.dirname(CONFIG_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function load() {
  try {
    if (fs.existsSync(CONFIG_PATH)) {
      const stored = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
      config = { ...defaults, ...stored };
    }
  } catch (e) {
    console.error('Failed to load config.json:', e.message);
  }

  // Environment variables take precedence
  if (process.env.PORT) config.port = parseInt(process.env.PORT, 10);
  if (process.env.SPT_LOG_PATH) config.sptLogPath = process.env.SPT_LOG_PATH;
  if (process.env.ALLOWED_ORIGINS) {
    config.allowedOrigins = process.env.ALLOWED_ORIGINS.split(',').map((s) => s.trim());
  }
}

function get(key) {
  return config[key];
}

function set(key, value) {
  config[key] = value;
  save();
}

function getAll() {
  return { ...config };
}

function save() {
  try {
    ensureDir();
    // Only persist user-tunable settings — not secrets or env-sourced values
    const toSave = {
      sptLogPath: config.sptLogPath,
      historyLimit: config.historyLimit,
      systemMonitorInterval: config.systemMonitorInterval
    };
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(toSave, null, 2));
  } catch (e) {
    console.error('Failed to save config.json:', e.message);
  }
}

load();

module.exports = { get, set, getAll, load, save };
