import { WebSocketServer, WebSocket } from 'ws';
import { createHash } from 'node:crypto';
import * as DB from './database.js';

export function peerProxy(httpServer, { getUserByToken = DB.getUserByToken, heartbeatMs = 10000 } = {}) {
  const wss = new WebSocketServer({
    noServer: true,
    maxPayload: 4096,
  });

  httpServer.on('upgrade', async (request, socket, head) => {
    // Authentication is asynchronous; handle disconnects during the lookup.
    socket.on('error', () => socket.destroy());
    const reject = () => {
      if (socket.destroyed) return;
      socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
      socket.destroy();
    };

    try {
      if (request.url !== '/ws') {
        return socket.destroy();
      }

      const origin = new URL(request.headers.origin);

      if (
        origin.host !== request.headers.host ||
        !['http:', 'https:'].includes(origin.protocol)
      ) {
        return reject();
      }

      const token = request.headers.cookie
        ?.split(';')
        .map((cookie) => cookie.trim())
        .find((cookie) => cookie.startsWith('token='))
        ?.slice(6);

      if (!token || !/^[a-f0-9]{64}$/.test(token)) {
        return reject();
      }

      const tokenHash = createHash('sha256')
        .update(token)
        .digest('hex');

      const user = await getUserByToken(tokenHash);

      if (!user) {
        return reject();
      }

      if (socket.destroyed) return;

      wss.handleUpgrade(request, socket, head, (ws) => {
        ws.owner = user.email;
        ws.tokenHash = tokenHash;

        wss.emit('connection', ws, request);
      });
    } catch {
      reject();
    }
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
      message: 'Live updates connected',
    }));
  });

  let checking = false;
  const heartbeat = setInterval(async () => {
    if (checking) return;
    checking = true;
    try {
      for (const socket of wss.clients) {
        if (!socket.isAlive) {
          socket.terminate();
          continue;
        }

        try {
          const user = await getUserByToken(socket.tokenHash);

          if (!user || user.email !== socket.owner) {
            socket.terminate();
            continue;
          }

          socket.isAlive = false;
          socket.ping();
        } catch {
          socket.terminate();
        }
      }
    } finally {
      checking = false;
    }
  }, heartbeatMs);

  wss.on('close', () => {
    clearInterval(heartbeat);
  });

  return wss;
}

export async function broadcastToOwner(wss, owner, event, getUserByToken = DB.getUserByToken) {
  const message = JSON.stringify(event);

  for (const socket of wss.clients) {
    if (
      socket.owner !== owner ||
      socket.readyState !== WebSocket.OPEN
    ) {
      continue;
    }

    try {
      const user = await getUserByToken(socket.tokenHash);

      if (user?.email === owner && socket.readyState === WebSocket.OPEN) {
        socket.send(message);
      } else {
        socket.terminate();
      }
    } catch {
      socket.terminate();
    }
  }
}