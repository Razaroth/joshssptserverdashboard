import { useState, useEffect, useCallback, useRef } from 'react';
import { isSpotlightEvent } from '../lib/eventVisuals';

const DISPLAY_MS = 6500;  // How long each spotlight card is shown
const GAP_MS = 400;       // Gap between consecutive cards

export function useSpotlightQueue(socket) {
  const [current, setCurrent] = useState(null);
  const queueRef = useRef([]);
  const timerRef = useRef(null);
  const activeRef = useRef(false);

  const advance = useCallback(() => {
    if (queueRef.current.length === 0) {
      activeRef.current = false;
      return;
    }

    const next = queueRef.current.shift();
    setCurrent(next);
    activeRef.current = true;

    timerRef.current = setTimeout(() => {
      setCurrent(null);
      timerRef.current = setTimeout(advance, GAP_MS);
    }, DISPLAY_MS);
  }, []);

  const enqueue = useCallback(
    (event) => {
      if (!isSpotlightEvent(event)) return;
      queueRef.current.push(event);
      if (!activeRef.current) advance();
    },
    [advance]
  );

  useEffect(() => {
    if (!socket) return;
    socket.on('event', enqueue);
    return () => socket.off('event', enqueue);
  }, [socket, enqueue]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
    };
  }, []);

  const dismiss = useCallback(() => {
    clearTimeout(timerRef.current);
    setCurrent(null);
    activeRef.current = false;
    timerRef.current = setTimeout(advance, GAP_MS);
  }, [advance]);

  return { current, dismiss };
}
