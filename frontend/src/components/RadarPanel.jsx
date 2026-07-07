import React from 'react';
import { motion } from 'framer-motion';

/**
 * Decorative SVG radar in the spotlight area background.
 * Accepts recent events to place blips on the rings.
 */
export default function RadarPanel({ events = [] }) {
  const blips = events.slice(0, 6).map((e, i) => {
    const angle = (i * Math.PI * 2) / 6 - Math.PI / 2;
    const r = 22 + (i % 3) * 10;
    return {
      id: e.id || i,
      x: 50 + Math.cos(angle) * r,
      y: 50 + Math.sin(angle) * r,
      color: e.severity === 'error' ? '#ff4f4f' : e.severity === 'warning' ? '#ffcc00' : '#4fd1ff'
    };
  });

  return (
    <svg
      viewBox="0 0 100 100"
      className="absolute"
      style={{ width: '260px', height: '260px', opacity: 0.12, pointerEvents: 'none' }}
    >
      {/* Concentric rings */}
      {[38, 27, 16, 6].map((r) => (
        <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="#4fd1ff" strokeWidth="0.25" />
      ))}

      {/* Cross-hairs */}
      <line x1="50" y1="12" x2="50" y2="88" stroke="#4fd1ff" strokeWidth="0.15" />
      <line x1="12" y1="50" x2="88" y2="50" stroke="#4fd1ff" strokeWidth="0.15" />
      <line x1="23" y1="23" x2="77" y2="77" stroke="#4fd1ff" strokeWidth="0.1" />
      <line x1="77" y1="23" x2="23" y2="77" stroke="#4fd1ff" strokeWidth="0.1" />

      {/* Sweep line — animated via CSS to avoid SVG origin quirks */}
      <g style={{ transformOrigin: '50px 50px', animation: 'radar-sweep 4s linear infinite' }}>
        <line x1="50" y1="50" x2="50" y2="12" stroke="#4fd1ff" strokeWidth="0.6" opacity="0.9" />
        <line x1="50" y1="50" x2="44" y2="14" stroke="#4fd1ff" strokeWidth="0.3" opacity="0.4" />
      </g>

      {/* Event blips */}
      {blips.map((b) => (
        <circle
          key={b.id}
          cx={b.x}
          cy={b.y}
          r="2"
          fill={b.color}
          opacity="0.9"
        />
      ))}

      {/* Center dot */}
      <circle cx="50" cy="50" r="1.5" fill="#4fd1ff" opacity="0.6" />
    </svg>
  );
}
