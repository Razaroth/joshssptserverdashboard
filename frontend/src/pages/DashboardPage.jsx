import React, { useState, useEffect } from 'react';
import { useSocket } from '../hooks/useSocket';
import { useConsoleStream } from '../hooks/useConsoleStream';
import { useEventFeed } from '../hooks/useEventFeed';
import { api } from '../lib/api';
import TopBar from '../components/TopBar';
import HealthPanel from '../components/HealthPanel';
import ConsolePanel from '../components/ConsolePanel';
import EventFeed from '../components/EventFeed';
import SpotlightLayer from '../components/SpotlightLayer';
import RadarPanel from '../components/RadarPanel';

export default function DashboardPage() {
  const { socket, connected } = useSocket();
  const [systemStats, setSystemStats] = useState(null);
  const [initialEvents, setInitialEvents] = useState([]);
  const [initialConsole, setInitialConsole] = useState([]);

  // Load history on mount
  useEffect(() => {
    api.history.events(150).then(setInitialEvents).catch(() => {});
    api.history.console(300).then(setInitialConsole).catch(() => {});
    api.health().then(setSystemStats).catch(() => {});
  }, []);

  // Live system stats from socket
  useEffect(() => {
    if (!socket) return;
    const handler = (stats) => setSystemStats(stats);
    socket.on('system:stats', handler);
    return () => socket.off('system:stats', handler);
  }, [socket]);

  const consoleLines = useConsoleStream(socket, initialConsole);
  const events = useEventFeed(socket, initialEvents);

  // Count online players from recent events (naive approximation)
  const onlinePlayers = (() => {
    const recent = events.slice(0, 100);
    const logins = new Set(recent.filter((e) => e.type === 'player_login').map((e) => e.username));
    const logouts = new Set(recent.filter((e) => e.type === 'player_logout').map((e) => e.username));
    return [...logins].filter((u) => u && !logouts.has(u)).length;
  })();

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ background: '#060b10', color: '#c8d0e0' }}
    >
      <TopBar connected={connected} systemStats={systemStats} playerCount={onlinePlayers} />

      <div className="flex flex-1 overflow-hidden min-h-0">
        {/* ── Left: Health panel ──────────────────────────────────── */}
        <div
          className="w-52 shrink-0 border-r overflow-y-auto"
          style={{ borderColor: '#1a2535' }}
        >
          <HealthPanel stats={systemStats} />
        </div>

        {/* ── Center: Spotlight + Console ─────────────────────────── */}
        <div className="flex flex-col flex-1 overflow-hidden min-w-0">
          {/* Spotlight zone */}
          <div
            className="h-60 shrink-0 flex items-center justify-center relative border-b overflow-hidden"
            style={{ borderColor: '#1a2535', background: '#080c12' }}
          >
            {/* Radar background */}
            <div className="absolute inset-0 flex items-center justify-center">
              <RadarPanel events={events.slice(0, 6)} />
            </div>

            {connected ? (
              <div className="relative z-10 w-full h-full flex items-center justify-center">
                <SpotlightLayer socket={socket} />
              </div>
            ) : (
              <div className="relative z-10 text-xs font-mono tracking-widest text-gray-700">
                AWAITING CONNECTION...
              </div>
            )}
          </div>

          {/* Console panel fills remaining space */}
          <div className="flex-1 overflow-hidden min-h-0">
            <ConsolePanel lines={consoleLines} />
          </div>
        </div>

        {/* ── Right: Event feed ────────────────────────────────────── */}
        <div
          className="w-72 shrink-0 border-l overflow-hidden"
          style={{ borderColor: '#1a2535' }}
        >
          <EventFeed events={events} />
        </div>
      </div>
    </div>
  );
}
