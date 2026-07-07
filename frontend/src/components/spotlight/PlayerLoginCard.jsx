import React from 'react';
import { motion } from 'framer-motion';
import { getFactionTheme } from '../../lib/themeMap';
import { formatEventMessage } from '../../lib/eventVisuals';

export default function PlayerLoginCard({ event, onDismiss }) {
  const faction = event.faction || 'USEC';
  const theme = getFactionTheme(faction);
  const username = event.username || 'UNKNOWN';

  return (
    <motion.div
      initial={{ y: -100, opacity: 0, scale: 0.8 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ y: -60, opacity: 0, scale: 0.88 }}
      transition={{ type: 'spring', damping: 16, stiffness: 220, mass: 0.9 }}
      onClick={onDismiss}
      className="relative cursor-pointer select-none"
      style={{
        background: `linear-gradient(140deg, #0a0f18 0%, ${theme.bg} 100%)`,
        border: `1px solid ${theme.border}`,
        borderRadius: '10px',
        padding: '20px 28px 24px',
        minWidth: '300px',
        maxWidth: '400px',
        boxShadow: theme.glowShadow
      }}
    >
      {/* Faction badge */}
      <div
        className="absolute top-3 right-3 text-xs font-mono font-bold tracking-widest px-2 py-0.5 rounded"
        style={{
          color: theme.primary,
          border: `1px solid ${theme.border}`,
          fontSize: '10px',
          background: 'rgba(0,0,0,0.3)'
        }}
      >
        {faction.toUpperCase()}
      </div>

      {/* Status line */}
      <div
        className="text-xs font-mono tracking-widest mb-1.5 font-bold"
        style={{ color: theme.glow }}
      >
        ▶ OPERATOR DEPLOYED
      </div>

      {/* Username */}
      <motion.h2
        className="font-display font-black tracking-tight leading-none"
        style={{
          fontSize: '2.4rem',
          color: theme.primary,
          textShadow: `0 0 24px ${theme.glow}cc`
        }}
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.18, duration: 0.35 }}
      >
        {username}
      </motion.h2>

      <div className="mt-1 text-sm font-mono text-gray-600">
        has joined the server
      </div>

      {/* Soldier image */}
      <motion.div
        className="mt-4 flex justify-center"
        initial={{ opacity: 0, y: 24, scale: 0.75 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.45, type: 'spring', damping: 14 }}
      >
        <img
          src={theme.image}
          alt={`${faction} operator`}
          style={{
            height: '130px',
            filter: `drop-shadow(0 0 14px ${theme.glow}bb)`
          }}
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
      </motion.div>

      {/* Animated border pulse overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-lg"
        style={{ border: `2px solid ${theme.primary}` }}
        animate={{ opacity: [0.6, 0.05, 0.6] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Corner accents */}
      <div
        className="absolute top-0 left-0 w-4 h-4"
        style={{
          borderTop: `2px solid ${theme.primary}`,
          borderLeft: `2px solid ${theme.primary}`,
          borderTopLeftRadius: '9px'
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-4 h-4"
        style={{
          borderBottom: `2px solid ${theme.primary}`,
          borderRight: `2px solid ${theme.primary}`,
          borderBottomRightRadius: '9px'
        }}
      />

      <div className="absolute bottom-2 right-3 text-xs font-mono text-gray-700">
        click to dismiss
      </div>
    </motion.div>
  );
}
