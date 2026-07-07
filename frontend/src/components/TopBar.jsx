import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';

export default function TopBar({ connected, systemStats, playerCount = 0 }) {
  const { username, onLogout } = useAuth();

  return (
    <div
      className="flex items-center justify-between px-5 py-2.5 border-b shrink-0"
      style={{ background: '#070c12', borderColor: '#1a2535' }}
    >
      {/* Brand + connection status */}
      <div className="flex items-center gap-4">
        <span
          className="font-mono font-bold tracking-widest text-sm"
          style={{ color: '#4fd1ff', letterSpacing: '0.2em' }}
        >
          SPT LIVE DASHBOARD
        </span>

        <div
          className="flex items-center gap-1.5 px-2 py-1 rounded text-xs font-mono"
          style={{
            background: connected ? 'rgba(0,255,136,0.08)' : 'rgba(255,79,79,0.08)',
            border: `1px solid ${connected ? 'rgba(0,255,136,0.25)' : 'rgba(255,79,79,0.25)'}`,
            color: connected ? '#00ff88' : '#ff4f4f'
          }}
        >
          <motion.span
            className="w-1.5 h-1.5 rounded-full inline-block"
            style={{ background: 'currentColor' }}
            animate={{ opacity: connected ? [1, 0.3, 1] : 1 }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          {connected ? 'CONNECTED' : 'OFFLINE'}
        </div>
      </div>

      {/* Center stats */}
      <div className="flex items-center gap-6 font-mono text-xs">
        <Stat label="PLAYERS" value={playerCount} color="#4fd1ff" />
        {systemStats && (
          <>
            <Stat
              label="CPU"
              value={`${systemStats.cpu}%`}
              color={systemStats.cpu > 80 ? '#ff4f4f' : '#00ff88'}
            />
            <Stat
              label="RAM"
              value={`${systemStats.memory?.percent ?? 0}%`}
              color={systemStats.memory?.percent > 85 ? '#ff4f4f' : '#a855f7'}
            />
          </>
        )}
      </div>

      {/* User + logout */}
      <div className="flex items-center gap-3 font-mono text-xs">
        <span className="text-gray-500">{username}</span>
        <button
          onClick={onLogout}
          className="px-3 py-1 rounded transition-colors text-gray-600 hover:text-red-400"
          style={{ border: '1px solid #1e2a3a' }}
        >
          LOGOUT
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value, color }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-gray-600">{label}</span>
      <span className="font-bold" style={{ color }}>{value}</span>
    </div>
  );
}
