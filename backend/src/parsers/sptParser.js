const { v4: uuidv4 } = require('uuid');
const rules = require('./rules');

/**
 * Extract ISO timestamp from common SPT log prefixes:
 *   [2024-01-01 12:00:00.000] ...
 *   2024-01-01T12:00:00.000Z ...
 *   [12:00:00] ...
 */
function extractTimestamp(line) {
  const patterns = [
    /^\[(\d{4}-\d{2}-\d{2}[\sT]\d{2}:\d{2}:\d{2}[.\d]*Z?)\]/,
    /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[.\dZ]*)/,
    /^\[(\d{2}:\d{2}:\d{2})\]/
  ];
  for (const p of patterns) {
    const m = line.match(p);
    if (m) {
      try {
        return new Date(m[1]).toISOString();
      } catch {
        break;
      }
    }
  }
  return new Date().toISOString();
}

/**
 * Extract log severity from bracket notation: [INFO] [WARN] [ERROR] etc.
 */
function extractSeverity(line) {
  const m = line.match(/\[(INFO|DEBUG|VERBOSE|WARNING|WARN|ERROR|CRITICAL)\]/i);
  if (!m) return null;
  const l = m[1].toLowerCase();
  if (l === 'warning' || l === 'warn') return 'warning';
  if (l === 'error' || l === 'critical') return 'error';
  if (l === 'debug' || l === 'verbose') return 'debug';
  return 'info';
}

/**
 * Parse a raw log line into a structured event object, or return null
 * if no rule matches and the line carries no meaningful severity.
 */
function parse(line) {
  for (const rule of rules) {
    const match = line.match(rule.pattern);
    if (!match) continue;

    const extra = rule.extract ? rule.extract(match, line) : {};
    return {
      id: `evt_${uuidv4().slice(0, 8)}`,
      type: rule.type,
      timestamp: extractTimestamp(line),
      severity: rule.severity || extractSeverity(line) || 'info',
      priority: rule.priority || 'low',
      message: extra.message || rule.message || line.trim(),
      raw: line,
      ...extra
    };
  }

  // No rule matched — emit a generic event only for error/warning lines
  const severity = extractSeverity(line);
  if (severity === 'error' || severity === 'warning') {
    return {
      id: `evt_${uuidv4().slice(0, 8)}`,
      type: severity,
      timestamp: extractTimestamp(line),
      severity,
      priority: severity === 'error' ? 'high' : 'medium',
      message: line.trim(),
      raw: line
    };
  }

  return null;
}

module.exports = { parse };
