import React from 'react';
import { motion } from 'framer-motion';

function Bar({ label, value, color }) {
  const pct = Math.min(100, Math.max(0, value));
  const barColor = pct > 85 ? '#ff4f4f' : pct > 65 ? '#ffcc00' : color;

  return (
    <div className="mb-3">
      <div className="flex justify-between text-xs font-mono mb-1">
        <span className="text-gray-500">{label}</span>
        <span style={{ color: barColor }}>{pct}%</span>
      </div>
      <div className="h-1 rounded-full" style={{ background: '#0f1921' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: barColor, boxShadow: `0 0 6px ${barColor}88` }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

function InfoTile({ label, value, color = '#7a8a9a' }) {
  return (
    <div
      className="p-2 rounded text-xs font-mono"
      style={{ background: '#080d12', border: '1px solid #1a2535' }}
    >
      <div className="text-gray-600 mb-0.5">{label}</div>
      <div style={{ color }} className="truncate font-bold">{value}</div>
    </div>
  );
}

function formatBytes(bytes) {
  if (!bytes) return '—';
  return `${(bytes / 1073741824).toFixed(1)} GB`;
}

function formatUptime(sec) {
  if (!sec && sec !== 0) return '—';
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

export default function HealthPanel({ stats }) {
  if (!stats) {
    return (
      <div className="p-4 text-center text-xs font-mono text-gray-700 mt-8">
        Awaiting system data...
      </div>
    );
  }

  return (
    <div className="p-4">
      <p className="text-xs font-mono font-bold tracking-widest text-gray-500 mb-4">
        SYSTEM HEALTH
      </p>

      <Bar label="CPU LOAD"  value={stats.cpu}               color="#4fd1ff" />
      <Bar label="RAM USAGE" value={stats.memory?.percent || 0} color="#a855f7" />

      <div className="grid grid-cols-2 gap-2 mt-4">
        <InfoTile label="UPTIME"   value={formatUptime(stats.uptime)}          color="#4fd1ff" />
        <InfoTile label="RAM USED" value={formatBytes(stats.memory?.used)}     color="#a855f7" />
        <InfoTile label="RAM TOTAL" value={formatBytes(stats.memory?.total)}   color="#556677" />
        <InfoTile label="PLATFORM"  value={stats.platform || '—'}              color="#556677" />
      </div>

      <div className="mt-2">
        <InfoTile label="HOSTNAME" value={stats.hostname || '—'} color="#7a8a9a" />
      </div>
    </div>
  );
}
