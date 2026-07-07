import { useState, useEffect } from 'react';

const MAX_EVENTS = 200;

export function useEventFeed(socket, initialEvents = []) {
  const [events, setEvents] = useState([]);

  // Sync initial history when it loads from the API
  useEffect(() => {
    if (initialEvents.length > 0) {
      setEvents(initialEvents);
    }
  }, [initialEvents]);

  // Prepend live events from the socket
  useEffect(() => {
    if (!socket) return;

    const handler = (event) => {
      setEvents((prev) => {
        const next = [event, ...prev];
        return next.length > MAX_EVENTS ? next.slice(0, MAX_EVENTS) : next;
      });
    };

    socket.on('event', handler);
    return () => socket.off('event', handler);
  }, [socket]);

  return events;
}
