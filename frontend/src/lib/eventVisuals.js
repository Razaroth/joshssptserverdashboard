// ─── Icon per event type (Unicode — no icon font needed) ─────────────────────
export const eventIcons = {
  player_login:      '▲',
  player_logout:     '▼',
  server_started:    '●',
  server_stopped:    '○',
  raid_started:      '⚔',
  raid_ended:        '⬛',
  boss_spawn:        '☠',
  mod_loaded:        '⚙',
  mod_failed:        '✖',
  error:             '✖',
  warning:           '⚠',
  performance_spike: '⚡',
  info:              '●'
};

// ─── Short label per event type ────────────────────────────────────────────────
export const eventLabels = {
  player_login:      'DEPLOYED',
  player_logout:     'EXTRACTED',
  server_started:    'SERVER ONLINE',
  server_stopped:    'SERVER OFFLINE',
  raid_started:      'RAID INITIATED',
  raid_ended:        'RAID COMPLETE',
  boss_spawn:        'BOSS DETECTED',
  mod_loaded:        'MOD LOADED',
  mod_failed:        'MOD FAILURE',
  error:             'ERROR',
  warning:           'WARNING',
  performance_spike: 'PERF SPIKE',
  info:              'INFO'
};

// ─── Which event types show in the animated spotlight panel ───────────────────
const SPOTLIGHT_TYPES = new Set([
  'player_login',
  'player_logout',
  'server_started',
  'server_stopped',
  'boss_spawn',
  'mod_failed',
  'raid_started'
]);

export function isSpotlightEvent(event) {
  return SPOTLIGHT_TYPES.has(event.type) || event.priority === 'critical';
}

// ─── Human-readable message for each event ───────────────────────────────────
export function formatEventMessage(event) {
  switch (event.type) {
    case 'player_login':
      return `${event.username || 'Unknown operator'} deployed to the server`;
    case 'player_logout':
      return `${event.username || 'Operator'} extracted`;
    case 'boss_spawn':
      return `${event.bossName || 'Boss'} has spawned`;
    case 'raid_started':
      return event.map
        ? `Raid on ${event.map.charAt(0).toUpperCase() + event.map.slice(1)} initiated`
        : 'Raid initiated';
    case 'raid_ended':
      return 'Raid concluded';
    case 'server_started':
      return 'SPT server is online';
    case 'server_stopped':
      return 'SPT server has gone offline';
    case 'mod_failed':
      return `Mod failure: ${event.modName || 'Unknown mod'}`;
    case 'mod_loaded':
      return `Mod loaded: ${event.modName || ''}`;
    default:
      return event.message || event.raw?.slice(0, 100) || event.type;
  }
}
