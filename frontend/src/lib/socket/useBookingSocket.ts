'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { useSocket } from './useSocket';
import { useAuthStore } from '@/stores/authStore';

export interface ChatMessage {
  id: string;
  booking_id: string;
  sender_id: string;
  sender_name?: string;
  content: string;
  type?: 'text' | 'system' | 'proposal';
  is_read?: boolean;
  created_at: string;
}

export interface LiveLocationData {
  lat: number;
  lng: number;
  speed?: number;
  heading?: number;
  accuracy?: number;
  updated_at: string;
}

export interface UseBookingSocketOptions {
  bookingId: string;
  onStatusChanged?: (newStatus: string) => void;
  onContactReleased?: (data: { provider_phone?: string; seeker_phone?: string }) => void;
}

export function useBookingSocket({
  bookingId,
  onStatusChanged,
  onContactReleased,
}: UseBookingSocketOptions) {
  const { socket, isConnected } = useSocket();
  const user = useAuthStore((s) => s.user);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isOtherTyping, setIsOtherTyping] = useState(false);
  const [typingUserName, setTypingUserName] = useState<string | null>(null);
  const [lastLiveLocation, setLastLiveLocation] = useState<LiveLocationData | null>(null);

  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize initial mock / welcome message if history is empty
  useEffect(() => {
    if (bookingId && messages.length === 0) {
      setMessages([
        {
          id: `sys_init_${bookingId}`,
          booking_id: bookingId,
          sender_id: 'system',
          sender_name: 'Set Share Escrow Protection',
          content:
            'Trip coordination chat active. Contact numbers remain masked until meetup spot agreement under DPDP Act privacy protocol.',
          type: 'system',
          created_at: new Date(Date.now() - 3600000).toISOString(),
        },
      ]);
    }
  }, [bookingId, messages.length]);

  // Join room and attach listeners
  useEffect(() => {
    if (!socket || !bookingId) return;

    // Join room (support both room event patterns)
    socket.emit('booking.join', { bookingId });
    socket.emit('join_room', `booking:${bookingId}`);

    // Handle new incoming messages
    const handleNewMessage = (msg: ChatMessage) => {
      setMessages((prev) => {
        if (prev.some((m) => m.id === msg.id)) return prev;
        return [...prev, msg];
      });
    };

    // Handle typing events
    const handleTyping = (data: { userId: string; userName?: string; isTyping: boolean }) => {
      if (data.userId !== user?.id) {
        setIsOtherTyping(data.isTyping);
        setTypingUserName(data.isTyping ? data.userName || 'Companion' : null);

        if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
        if (data.isTyping) {
          typingTimeoutRef.current = setTimeout(() => {
            setIsOtherTyping(false);
            setTypingUserName(null);
          }, 3000);
        }
      }
    };

    // Handle booking status updates
    const handleStatusChanged = (payload: { bookingId: string; status: string }) => {
      if (payload.bookingId === bookingId) {
        onStatusChanged?.(payload.status);
      }
    };

    // Handle contact released event
    const handleContactReleased = (payload: {
      bookingId: string;
      provider_phone?: string;
      seeker_phone?: string;
    }) => {
      if (payload.bookingId === bookingId) {
        onContactReleased?.(payload);
      }
    };

    // Handle real-time vehicle GPS coordinates broadcast
    const handleLocationUpdate = (coords: LiveLocationData) => {
      setLastLiveLocation(coords);
    };

    // Register listeners
    socket.on('booking.new_message', handleNewMessage);
    socket.on('message.new', handleNewMessage);
    socket.on('booking.message', handleNewMessage);
    socket.on('message.typing', handleTyping);
    socket.on('booking.status_changed', handleStatusChanged);
    socket.on('booking.contact_released', handleContactReleased);
    socket.on('location.update', handleLocationUpdate);

    return () => {
      socket.emit('booking.leave', { bookingId });
      socket.emit('leave_room', `booking:${bookingId}`);

      socket.off('booking.new_message', handleNewMessage);
      socket.off('message.new', handleNewMessage);
      socket.off('booking.message', handleNewMessage);
      socket.off('message.typing', handleTyping);
      socket.off('booking.status_changed', handleStatusChanged);
      socket.off('booking.contact_released', handleContactReleased);
      socket.off('location.update', handleLocationUpdate);

      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    };
  }, [socket, bookingId, user?.id, onStatusChanged, onContactReleased]);

  // Action: Send Message
  const sendMessage = useCallback(
    (content: string, type: 'text' | 'system' | 'proposal' = 'text') => {
      if (!content.trim() || !user) return;

      const newMsg: ChatMessage = {
        id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        booking_id: bookingId,
        sender_id: user.id,
        sender_name: user.name || 'You',
        content: content.trim(),
        type,
        created_at: new Date().toISOString(),
      };

      // Optimistic local update
      setMessages((prev) => [...prev, newMsg]);

      // Emit over WebSocket if connected
      if (socket && isConnected) {
        socket.emit('message.send', {
          bookingId,
          content: newMsg.content,
          type,
          senderId: user.id,
          senderName: user.name,
        });
      }
    },
    [socket, isConnected, bookingId, user]
  );

  // Action: Send Typing Status
  const sendTyping = useCallback(
    (typing: boolean) => {
      if (socket && isConnected && user) {
        socket.emit('message.typing', {
          bookingId,
          userId: user.id,
          userName: user.name,
          isTyping: typing,
        });
      }
    },
    [socket, isConnected, bookingId, user]
  );

  // Action: Broadcast Live Location (used by Provider driver)
  const sendLocation = useCallback(
    (coords: { lat: number; lng: number; speed?: number; heading?: number }) => {
      const data: LiveLocationData = {
        ...coords,
        updated_at: new Date().toISOString(),
      };
      setLastLiveLocation(data);

      if (socket && isConnected) {
        socket.emit('location.update', {
          bookingId,
          ...data,
        });
      }
    },
    [socket, isConnected, bookingId]
  );

  return {
    messages,
    isOtherTyping,
    typingUserName,
    lastLiveLocation,
    sendMessage,
    sendTyping,
    sendLocation,
    isConnected,
  };
}
