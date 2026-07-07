// ─── Faction themes ────────────────────────────────────────────────────────────
export const factionThemes = {
  USEC: {
    primary: '#4fd1ff',
    glow: '#00b4d8',
    bg: 'rgba(0, 180, 216, 0.07)',
    border: 'rgba(79, 209, 255, 0.45)',
    glowShadow: '0 0 40px rgba(79,209,255,0.35), 0 0 80px rgba(79,209,255,0.12)',
    image: '/assets/characters/default-usec.svg'
  },
  BEAR: {
    primary: '#ff4f4f',
    glow: '#d81010',
    bg: 'rgba(216, 16, 16, 0.07)',
    border: 'rgba(255, 79, 79, 0.45)',
    glowShadow: '0 0 40px rgba(255,79,79,0.35), 0 0 80px rgba(255,79,79,0.12)',
    image: '/assets/characters/default-bear.svg'
  },
  SCAV: {
    primary: '#ffcc00',
    glow: '#d4a017',
    bg: 'rgba(212, 160, 23, 0.07)',
    border: 'rgba(255, 204, 0, 0.45)',
    glowShadow: '0 0 40px rgba(255,204,0,0.35), 0 0 80px rgba(255,204,0,0.12)',
    image: '/assets/characters/default-scav.svg'
  }
};

export function getFactionTheme(faction) {
  return factionThemes[(faction || '').toUpperCase()] || factionThemes.USEC;
}

// ─── Severity color map ────────────────────────────────────────────────────────
export const severityColors = {
  info:    { text: '#4fd1ff', bg: 'rgba(79,209,255,0.08)',  border: 'rgba(79,209,255,0.25)' },
  warning: { text: '#ffcc00', bg: 'rgba(255,204,0,0.08)',   border: 'rgba(255,204,0,0.25)' },
  error:   { text: '#ff4f4f', bg: 'rgba(255,79,79,0.08)',   border: 'rgba(255,79,79,0.25)' },
  debug:   { text: '#556677', bg: 'rgba(85,102,119,0.05)',  border: 'rgba(85,102,119,0.15)' }
};

// ─── Rarity tiers ──────────────────────────────────────────────────────────────
export const rarityTiers = {
  common:    { label: 'COMMON',    color: '#7a8a9a', glow: false },
  rare:      { label: 'RARE',      color: '#4fd1ff', glow: true,  intensity: 1 },
  epic:      { label: 'EPIC',      color: '#a855f7', glow: true,  intensity: 1.5 },
  legendary: { label: 'LEGENDARY', color: '#f59e0b', glow: true,  intensity: 2 },
  mythic:    { label: 'MYTHIC',    color: '#ff4f4f', glow: true,  intensity: 3 }
};

export function getEventRarity(event) {
  if (event.type === 'boss_spawn')     return 'mythic';
  if (event.priority === 'critical')   return 'legendary';
  if (event.severity === 'error')      return 'epic';
  if (event.type === 'server_started') return 'rare';
  if (event.type === 'player_login')   return 'rare';
  if (event.type === 'raid_started')   return 'rare';
  return 'common';
}
