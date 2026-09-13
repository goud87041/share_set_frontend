'use client';

import { useEffect, useState } from 'react';
import { Socket } from 'socket.io-client';
import { useAuthStore } from '@/stores/authStore';
import {
  connectSocket,
  disconnectSocket,
  getSocket,
  isSocketConnected,
  subscribeToConnectionState,
} from './socketClient';

export interface UseSocketReturn {
  socket: Socket | null;
  isConnected: boolean;
}

/**
 * Hook to initialize and access the global Socket.IO connection.
 * Connects automatically when user is authenticated, and disconnects on logout.
 */
export function useSocket(): UseSocketReturn {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const accessToken = useAuthStore((s) => s.accessToken);
  const [isConnected, setIsConnected] = useState<boolean>(isSocketConnected());

  useEffect(() => {
    let socketInstance: Socket | null = null;

    if (isAuthenticated) {
      socketInstance = connectSocket(accessToken);
    } else {
      disconnectSocket();
      setIsConnected(false);
    }

    const unsubscribe = subscribeToConnectionState((connected) => {
      setIsConnected(connected);
    });

    return () => {
      unsubscribe();
    };
  }, [isAuthenticated, accessToken]);

  return {
    socket: getSocket(),
    isConnected,
  };
}
