import { io, Socket } from 'socket.io-client';
import { getAccessToken } from '@/lib/api/client';

const SOCKET_URL =
  process.env.NEXT_PUBLIC_SOCKET_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  'http://localhost:3000';

let socket: Socket | null = null;
let connectionListeners: Array<(connected: boolean) => void> = [];

/**
 * Initializes or returns the singleton Socket.IO connection.
 * Sends the access token in the auth payload for server-side JWT verification.
 */
export function getSocket(): Socket | null {
  return socket;
}

export function isSocketConnected(): boolean {
  return socket?.connected ?? false;
}

export function subscribeToConnectionState(listener: (connected: boolean) => void) {
  connectionListeners.push(listener);
  return () => {
    connectionListeners = connectionListeners.filter((l) => l !== listener);
  };
}

function notifyConnectionChange(connected: boolean) {
  connectionListeners.forEach((listener) => {
    try {
      listener(connected);
    } catch (e) {
      console.error('[Socket] Listener notification error:', e);
    }
  });
}

export function connectSocket(customToken?: string | null): Socket {
  const token = customToken !== undefined ? customToken : getAccessToken();

  if (socket) {
    if (socket.connected) {
      return socket;
    }
    socket.connect();
    return socket;
  }

  socket = io(SOCKET_URL, {
    autoConnect: true,
    reconnection: true,
    reconnectionAttempts: 10,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    timeout: 10000,
    transports: ['websocket', 'polling'],
    auth: {
      token: token ? `Bearer ${token}` : undefined,
    },
  });

  socket.on('connect', () => {
    console.info('[Socket] Connected to server with ID:', socket?.id);
    notifyConnectionChange(true);
  });

  socket.on('disconnect', (reason) => {
    console.warn('[Socket] Disconnected from server. Reason:', reason);
    notifyConnectionChange(false);
  });

  socket.on('connect_error', (error) => {
    console.error('[Socket] Connection error:', error.message);
    notifyConnectionChange(false);
  });

  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
    notifyConnectionChange(false);
    console.info('[Socket] Socket disconnected manually.');
  }
}
