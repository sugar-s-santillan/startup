import { useEffect, useRef, useState } from 'react';

export default function useWebSocket(onMessage) {
  const messageHandler = useRef(onMessage);
  messageHandler.current = onMessage;
  const [status, setStatus] = useState('connecting');
  const [lastMessage, setLastMessage] = useState(null);

  useEffect(() => {
    let socket;
    let reconnectTimer;
    let active = true;
    let attempts = 0;

    function connect() {
      if (!active) return;

      setStatus('connecting');

      const protocol =
        window.location.protocol === 'https:' ? 'wss:' : 'ws:';

      socket = new WebSocket(
        `${protocol}//${window.location.host}/ws`
      );

      socket.onopen = () => {
        if (active) {
          attempts = 0;
          setStatus('connected');
        }
      };

      socket.onmessage = (event) => {
        if (!active) return;

        try {
          const message = JSON.parse(event.data);
          setLastMessage(message);
          messageHandler.current?.(message);
        } catch {
          console.error('Invalid WebSocket message');
        }
      };

      socket.onclose = () => {
        if (!active) return;

        setStatus('disconnected');

        reconnectTimer = setTimeout(connect, Math.min(30000, 1000 * 2 ** attempts++) + Math.random() * 500);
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