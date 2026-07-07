import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSpotlightQueue } from '../hooks/useSpotlightQueue';
import PlayerLoginCard from './spotlight/PlayerLoginCard';

/** Generic card for spotlight events that aren't player logins */
function GenericCard({ event, onDismiss }) {
  const colorMap = {
    server_started:    '#00ff88',
    server_stopped:    '#888888',
    boss_spawn:        '#ff4f4f',
    mod_failed:        '#ff4f4f',
    raid_started:      '#ff8800',
    error:             '#ff4f4f',
    warning:           '#ffcc00'
  };
  const color = colorMap[event.type] || colorMap[event.severity] || '#4fd1ff';

  const icon = {
    server_started: '●',
    server_stopped: '○',
    boss_spawn:     '☠',
    mod_failed:     '✖',
    raid_started:   '⚔',
    error:          '✖',
    warning:        '⚠'
  }[event.type] || '▶';

  return (
    <motion.div
      initial={{ scale: 0.78, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.82, opacity: 0 }}
      transition={{ type: 'spring', damping: 18, stiffness: 200 }}
      onClick={onDismiss}
      className="cursor-pointer select-none px-7 py-5 rounded-lg"
      style={{
        background: '#0a0f18',
        border: `1px solid ${color}44`,
        boxShadow: `0 0 30px ${color}22, 0 0 60px ${color}0a`,
        minWidth: '280px',
        maxWidth: '400px'
      }}
    >
      <div className="text-xs font-mono tracking-widest mb-2" style={{ color }}>
        {icon} {event.type.replace(/_/g, ' ').toUpperCase()}
      </div>
      <div
        className="font-display font-bold text-xl"
        style={{ color, textShadow: `0 0 16px ${color}88` }}
      >
        {event.message || event.bossName || event.type}
      </div>
      {event.map && (
        <div className="mt-1 text-xs font-mono text-gray-600">
          MAP: {event.map.toUpperCase()}
        </div>
      )}
    </motion.div>
  );
}

export default function SpotlightLayer({ socket }) {
  const { current, dismiss } = useSpotlightQueue(socket);

  return (
    <div className="flex items-center justify-center w-full h-full pointer-events-none">
      <div className="pointer-events-auto">
        <AnimatePresence mode="wait">
          {current &&
            (current.type === 'player_login' ? (
              <PlayerLoginCard key={current.id} event={current} onDismiss={dismiss} />
            ) : (
              <GenericCard key={current.id} event={current} onDismiss={dismiss} />
            ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
