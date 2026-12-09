import { WebSocketServer, WebSocket } from 'ws';

export function peerProxy(httpServer) {
  const wss = new WebSocketServer({
    server: httpServer,
    path: '/ws',
  });

  wss.on('connection', (socket) => {
    socket.isAlive = true;

    socket.on('pong', () => {
      socket.isAlive = true;
    });

    socket.on('error', () => {
      socket.terminate();
    });

    socket.send(JSON.stringify({
      type: 'connected',
      message: 'WebSocket connected',
    }));
  });

  const heartbeat = setInterval(() => {
    wss.clients.forEach((socket) => {
      if (!socket.isAlive) {
        return socket.terminate();
      }

      socket.isAlive = false;
      socket.ping();
    });
  }, 10000);

  wss.on('close', () => {
    clearInterval(heartbeat);
  });

  return wss;
}