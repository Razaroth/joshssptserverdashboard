const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '../../data/history.json');
const MAX_EVENTS = 500;
const MAX_CONSOLE = 1000;

let events = [];
let consoleLines = [];

// ─── Persistence ──────────────────────────────────────────────────────────────

function ensureDir() {
  const dir = path.dirname(DATA_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function load() {
  try {
    ensureDir();
    if (fs.existsSync(DATA_PATH)) {
      const data = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
      events = Array.isArray(data.events) ? data.events : [];
      consoleLines = Array.isArray(data.consoleLines) ? data.consoleLines : [];
    }
  } catch {
    events = [];
    consoleLines = [];
  }
}

let saveTimer = null;
function scheduleSave() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      ensureDir();
      fs.writeFileSync(DATA_PATH, JSON.stringify({ events, consoleLines }, null, 2));
    } catch { /* non-fatal */ }
  }, 3000);
}

// ─── Public API ───────────────────────────────────────────────────────────────

function addEvent(event) {
  events.unshift(event);
  if (events.length > MAX_EVENTS) events = events.slice(0, MAX_EVENTS);
  scheduleSave();
}

function addConsoleLine(line) {
  consoleLines.unshift({ ts: new Date().toISOString(), line });
  if (consoleLines.length > MAX_CONSOLE) consoleLines = consoleLines.slice(0, MAX_CONSOLE);
}

function getEvents(limit = 100) {
  return events.slice(0, Math.min(limit, MAX_EVENTS));
}

function getConsoleLines(limit = 200) {
  return consoleLines.slice(0, Math.min(limit, MAX_CONSOLE));
}

load();

module.exports = { addEvent, addConsoleLine, getEvents, getConsoleLines };
