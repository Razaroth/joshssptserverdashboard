import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { io } from 'socket.io-client';
import { getToken } from '../lib/api';
import PlayerLoginCard from '../components/spotlight/PlayerLoginCard';
import { isSpotlightEvent } from '../lib/eventVisuals';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || window.location.origin;
const DISPLAY_MS = 7000;

/**
 * /overlay — transparent, minimal layout for OBS Browser Source.
 *
 * OBS setup:
 *   1. Add Browser Source
 *   2. URL: http://localhost:5173/overlay
 *   3. Enable "Allow transparency"
 *   4. Width: 800 px, Height: 600 px (adjust to your scene)
 */
export default function OverlayPage() {
  const [event, setEvent] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const token = getToken();
    if (!token) return;

    const socket = io(BACKEND_URL, {
      auth: { token },
      transports: ['websocket', 'polling']
    });

    socket.on('event', (e) => {
      if (!isSpotlightEvent(e)) return;
      setEvent(e);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setEvent(null), DISPLAY_MS);
    });

    return () => {
      socket.disconnect();
      clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div
      className="min-h-screen flex items-start justify-center pt-12"
      style={{ background: 'transparent' }}
    >
      <AnimatePresence mode="wait">
        {event &&
          (event.type === 'player_login' ? (
            <PlayerLoginCard
              key={event.id}
              event={event}
              onDismiss={() => setEvent(null)}
            />
          ) : (
            <OverlayGenericCard
              key={event.id}
              event={event}
              onDismiss={() => setEvent(null)}
            />
          ))}
      </AnimatePresence>
    </div>
  );
}

function OverlayGenericCard({ event, onDismiss }) {
  const colorMap = {
    boss_spawn:     '#ff4f4f',
    server_started: '#00ff88',
    server_stopped: '#888',
    raid_started:   '#ff8800',
    error:          '#ff4f4f',
    warning:        '#ffcc00'
  };
  const color = colorMap[event.type] || '#4fd1ff';

  return (
    <motion.div
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      onClick={onDismiss}
      className="cursor-pointer px-7 py-5 rounded-xl font-mono"
      style={{
        background: 'rgba(10, 14, 20, 0.88)',
        border: `1px solid ${color}55`,
        boxShadow: `0 0 30px ${color}22`,
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)'
      }}
    >
      <div className="text-xs tracking-widest mb-1" style={{ color }}>
        ▶ {event.type.replace(/_/g, ' ').toUpperCase()}
      </div>
      <div className="text-xl font-bold" style={{ color }}>
        {event.message || event.type}
      </div>
    </motion.div>
  );
}
