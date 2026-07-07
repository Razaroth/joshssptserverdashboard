import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { severityColors } from '../lib/themeMap';
import { eventIcons, eventLabels, formatEventMessage } from '../lib/eventVisuals';

function EventItem({ event }) {
  const colors = severityColors[event.severity] || severityColors.info;
  const icon = eventIcons[event.type] || eventIcons.info;
  const label = eventLabels[event.type] || event.type.replace(/_/g, ' ').toUpperCase();
  const msg = formatEventMessage(event);
  const ts = new Date(event.timestamp).toLocaleTimeString();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.18 }}
      className="flex items-start gap-2 px-3 py-2 rounded mb-1 text-xs font-mono"
      style={{
        background: colors.bg,
        borderLeft: `3px solid ${colors.border}`
      }}
    >
      <span
        className="shrink-0 mt-0.5 w-4 text-center"
        style={{ color: colors.text }}
      >
        {icon}
      </span>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-bold tracking-wide" style={{ color: colors.text }}>
            {label}
          </span>
          {event.username && (
            <span className="text-gray-500">{event.username}</span>
          )}
          {event.map && (
            <span className="text-gray-600">{event.map.toUpperCase()}</span>
          )}
        </div>
        <div className="text-gray-600 truncate mt-0.5">{msg}</div>
      </div>

      <span className="shrink-0 text-gray-700">{ts}</span>
    </motion.div>
  );
}

export default function EventFeed({ events }) {
  return (
    <div className="flex flex-col h-full">
      <div
        className="flex items-center justify-between px-3 py-2 border-b shrink-0"
        style={{ borderColor: '#1a2535', background: '#080d12' }}
      >
        <span className="text-xs font-mono font-bold tracking-widest text-gray-600">
          ACTIVITY FEED
        </span>
        <span className="text-xs font-mono text-gray-700">{events.length}</span>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        <AnimatePresence initial={false}>
          {events.map((event) => (
            <EventItem key={event.id} event={event} />
          ))}
        </AnimatePresence>

        {events.length === 0 && (
          <div className="text-center text-gray-700 text-xs font-mono mt-10">
            Awaiting events...
          </div>
        )}
      </div>
    </div>
  );
}
