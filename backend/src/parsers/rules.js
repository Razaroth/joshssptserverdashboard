/**
 * SPT log parser rules.
 *
 * Each rule:
 *   pattern  - RegExp matched against a raw log line
 *   type     - structured event type emitted to the frontend
 *   severity - 'info' | 'warning' | 'error' | 'debug'
 *   priority - 'low' | 'medium' | 'high' | 'critical'
 *   message  - static fallback message (optional)
 *   extract  - fn(regexMatch, rawLine) => extra fields to merge into the event
 *
 * Rules are checked in order — first match wins.
 * Add or edit patterns here to match your specific SPT version's log format.
 */

const rules = [
  // ── Server lifecycle ────────────────────────────────────────────────────────
  {
    pattern: /(?:started|listening|running)\s+(?:on\s+port\s*\d+|http\s*server|web\s*server)/i,
    type: 'server_started',
    severity: 'info',
    priority: 'high',
    message: 'SPT server started'
  },
  {
    pattern: /server\s+(?:is\s+)?(?:started|ready|online)/i,
    type: 'server_started',
    severity: 'info',
    priority: 'high',
    message: 'SPT server is online'
  },
  {
    pattern: /server\s+(?:stopped|shutting\s*down|offline|exiting)/i,
    type: 'server_stopped',
    severity: 'info',
    priority: 'high',
    message: 'SPT server stopped'
  },

  // ── Player login ─────────────────────────────────────────────────────────────
  {
    // "Profile: GhostLead loaded" / "Profile GhostLead has been loaded"
    pattern: /[Pp]rofile[:\s]+([A-Za-z0-9_\-\.]+)\s+(?:has\s+been\s+)?loaded/,
    type: 'player_login',
    severity: 'info',
    priority: 'high',
    extract: (m) => ({ username: m[1] })
  },
  {
    // "Session started for: GhostLead" / "User GhostLead connected"
    pattern: /(?:[Ss]ession\s+(?:started|created|initialized)\s+for[:\s]+|[Uu]ser\s+connected[:\s]+)([A-Za-z0-9_\-\.]+)/,
    type: 'player_login',
    severity: 'info',
    priority: 'high',
    extract: (m) => ({ username: m[1] })
  },
  {
    // "Client connected: <ip> profile: GhostLead"
    pattern: /[Cc]lient\s+connected.*[Pp]rofile[:\s]+([A-Za-z0-9_\-\.]+)/,
    type: 'player_login',
    severity: 'info',
    priority: 'high',
    extract: (m) => ({ username: m[1] })
  },

  // ── Player logout ────────────────────────────────────────────────────────────
  {
    pattern: /(?:[Ss]ession\s+(?:ended|closed)\s+for[:\s]+|[Uu]ser\s+disconnected[:\s]+)([A-Za-z0-9_\-\.]+)/,
    type: 'player_logout',
    severity: 'info',
    priority: 'medium',
    extract: (m) => ({ username: m[1] })
  },

  // ── Raid events ──────────────────────────────────────────────────────────────
  {
    // "Loading location: customs" / "Raid on Interchange"
    pattern: /(?:[Ll]oading\s+(?:map|location)[:\s]+|[Rr]aid\s+on\s+)([A-Za-z_\-]+)/,
    type: 'raid_started',
    severity: 'info',
    priority: 'high',
    extract: (m) => ({ map: m[1] })
  },
  {
    pattern: /[Rr]aid\s+(?:started|created|initialized|beginning)/,
    type: 'raid_started',
    severity: 'info',
    priority: 'high',
    message: 'Raid has started'
  },
  {
    pattern: /[Rr]aid\s+(?:ended|finished|completed)/,
    type: 'raid_ended',
    severity: 'info',
    priority: 'medium',
    message: 'Raid has ended'
  },

  // ── Boss events ───────────────────────────────────────────────────────────────
  {
    pattern: /(Reshala|Tagilla|Sanitar|Shturman|Killa|Gluhar|Glukhar|Knight|Birdeye|Big\s*Pipe|Zryachiy|Cultist\s*Priest)\s+(?:spawned|detected|activated|appeared)/i,
    type: 'boss_spawn',
    severity: 'info',
    priority: 'critical',
    extract: (m) => ({ bossName: m[1] })
  },

  // ── Mod events ────────────────────────────────────────────────────────────────
  {
    pattern: /(?:[Ll]oading\s+mod|[Mm]od\s+(?:loaded|registered))[:\s]+(.+?)(?:\s+v[\d.]+)?$/,
    type: 'mod_loaded',
    severity: 'info',
    priority: 'low',
    extract: (m) => ({ modName: m[1]?.trim() })
  },
  {
    pattern: /(?:[Ff]ailed\s+to\s+load\s+mod|[Mm]od\s+(?:failed|error|crash(?:ed)?))[:\s]*(.*)$/i,
    type: 'mod_failed',
    severity: 'error',
    priority: 'high',
    extract: (m) => ({ modName: m[1]?.trim() })
  },

  // ── Errors & warnings (by log level bracket) ─────────────────────────────────
  {
    pattern: /\[ERROR\]/i,
    type: 'error',
    severity: 'error',
    priority: 'high'
  },
  {
    pattern: /\[(?:WARNING|WARN)\]/i,
    type: 'warning',
    severity: 'warning',
    priority: 'medium'
  },
  {
    // Unhandled exceptions / stack traces
    pattern: /[Uu]nhandled\s+[Ee]xception|[Ss]tack\s*[Tt]race|[Ee]xception\s+thrown/,
    type: 'error',
    severity: 'error',
    priority: 'critical'
  },

  // ── Performance ───────────────────────────────────────────────────────────────
  {
    pattern: /[Ss]low\s+(?:response|request|query)|(?:request\s+)?timed?\s*out/i,
    type: 'performance_spike',
    severity: 'warning',
    priority: 'medium'
  }
];

module.exports = rules;
