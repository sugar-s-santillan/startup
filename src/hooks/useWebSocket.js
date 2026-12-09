import { useEffect, useState } from 'react';

export default function useWebSocket() {
  const [status, setStatus] = useState('connecting');
  const [lastMessage, setLastMessage] = useState(null);

  useEffect(() => {
    let socket;
    let reconnectTimer;
    let active = true;

    function connect() {
      if (!active) return;

      setStatus('connecting');

      const protocol =
        window.location.protocol === 'https:' ? 'wss:' : 'ws:';

      socket = new WebSocket(
        `${protocol}//${window.location.host}/ws`
      );

      socket.onopen = () => {
        if (active) setStatus('connected');
      };

      socket.onmessage = (event) => {
        if (!active) return;

        try {
          const message = JSON.parse(event.data);
          setLastMessage(message);
        } catch {
          console.error('Invalid WebSocket message');
        }
      };

      socket.onclose = () => {
        if (!active) return;

        setStatus('disconnected');

        reconnectTimer = setTimeout(connect, 3000);
      };

      socket.onerror = () => {
        if (active) setStatus('disconnected');
        socket.close();
      };
    }

    connect();

    return () => {
      active = false;
      clearTimeout(reconnectTimer);
      socket?.close();
    };
  }, []);

  return { status, lastMessage };
}