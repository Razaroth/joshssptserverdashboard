import { useState, useEffect } from 'react';

const MAX_LINES = 500;

export function useConsoleStream(socket, initialLines = []) {
  const [lines, setLines] = useState([]);

  // Sync initial history when it loads from the API
  useEffect(() => {
    if (initialLines.length > 0) {
      setLines(initialLines);
    }
  }, [initialLines]);

  // Prepend live lines from the socket
  useEffect(() => {
    if (!socket) return;

    const handler = (data) => {
      setLines((prev) => {
        const next = [data, ...prev];
        return next.length > MAX_LINES ? next.slice(0, MAX_LINES) : next;
      });
    };

    socket.on('console:line', handler);
    return () => socket.off('console:line', handler);
  }, [socket]);

  return lines;
}
