'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, ShieldCheck } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { useBookingSocket } from '@/lib/socket/useBookingSocket';
import { MessageBubble } from './MessageBubble';
import { Avatar } from '@/components/ui/Avatar';
import styles from './chat.module.css';

export interface ChatWindowProps {
  bookingId: string;
  companionName: string;
  companionRole: 'Driver' | 'Passenger';
  companionAvatar?: string;
  onStatusChanged?: (status: string) => void;
  onContactReleased?: (data: { provider_phone?: string; seeker_phone?: string }) => void;
}

const QUICK_REPLIES = [
  'I have reached the meetup spot',
  'Running about 5 mins late',
  'Waiting near main gate / entrance',
  'What is the vehicle color & model?',
];

export const ChatWindow: React.FC<ChatWindowProps> = ({
  bookingId,
  companionName,
  companionRole,
  companionAvatar,
  onStatusChanged,
  onContactReleased,
}) => {
  const user = useAuthStore((s) => s.user);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    messages,
    isOtherTyping,
    typingUserName,
    sendMessage,
    sendTyping,
    isConnected,
  } = useBookingSocket({
    bookingId,
    onStatusChanged,
    onContactReleased,
  });

  // Auto-scroll to bottom when messages update or typing state changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOtherTyping]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputText(e.target.value);
    sendTyping(e.target.value.length > 0);
  };

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText('');
    sendTyping(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickReply = (text: string) => {
    sendMessage(text);
  };

  return (
    <div className={styles.chatContainer}>
      {/* Header */}
      <div className={styles.chatHeader}>
        <div className={styles.chatHeaderLeft}>
          <Avatar
            name={companionName}
            src={companionAvatar}
            size="sm"
            withGradientBorder={true}
          />
          <div className={styles.chatHeaderInfo}>
            <div className={styles.chatHeaderTitle}>
              {companionName} ({companionRole})
            </div>
            <div className={styles.chatHeaderSubtitle}>
              <span
                className={
                  isConnected ? styles.statusIndicatorDot : styles.statusIndicatorDotOffline
                }
              />
              {isConnected ? (
                <span>Connected • Live Sync</span>
              ) : (
                <span>Connecting socket...</span>
              )}
            </div>
          </div>
        </div>

        <div className={styles.chatHeaderSecurity}>
          <ShieldCheck size={14} />
          <span>DPDP Protected</span>
        </div>
      </div>

      {/* Messages List */}
      <div className={styles.messageArea}>
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            message={msg}
            isOwn={msg.sender_id === user?.id}
          />
        ))}

        {isOtherTyping && (
          <div className={styles.typingIndicatorRow}>
            <span>{typingUserName || companionName} is typing</span>
            <div className={styles.typingDots}>
              <span className={styles.typingDot} />
              <span className={styles.typingDot} />
              <span className={styles.typingDot} />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Replies */}
      <div className={styles.quickRepliesBar}>
        {QUICK_REPLIES.map((reply, i) => (
          <button
            key={i}
            type="button"
            className={styles.quickReplyChip}
            onClick={() => handleQuickReply(reply)}
          >
            {reply}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <div className={styles.inputBar}>
        <input
          type="text"
          className={styles.chatInput}
          placeholder={`Message ${companionName}... (Enter to send)`}
          value={inputText}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
        />
        <button
          type="button"
          className={styles.sendButton}
          onClick={handleSend}
          disabled={!inputText.trim()}
          title="Send message"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
};
