import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { getToken } from '../lib/api';

// When the backend serves the frontend (same origin), connect back to the same host.
// When running the dev server separately, VITE_BACKEND_URL overrides this.
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || window.location.origin;

export function useSocket() {
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const token = getToken();
    if (!token) return;

    const s = io(BACKEND_URL, {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnectionDelay: 1000,
      reconnectionDelayMax: 8000
    });

    s.on('connect', () => setConnected(true));
    s.on('disconnect', () => setConnected(false));
    s.on('connect_error', (err) => {
      console.warn('[socket] connect_error:', err.message);
      setConnected(false);
    });

    setSocket(s);

    return () => {
      s.disconnect();
      setSocket(null);
      setConnected(false);
    };
  }, []); // only create once per mount

  return { socket, connected };
}
