'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, CheckCheck, ShieldAlert, MapPin } from 'lucide-react';
import { ChatMessage } from '@/lib/socket/useBookingSocket';
import styles from './chat.module.css';

export interface MessageBubbleProps {
  message: ChatMessage;
  isOwn: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isOwn }) => {
  const isSystem = message.type === 'system' || message.sender_id === 'system';
  const isProposal = message.type === 'proposal';

  const timeString = React.useMemo(() => {
    try {
      const date = new Date(message.created_at);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  }, [message.created_at]);

  if (isSystem) {
    return (
      <div className={styles.systemMessageContainer}>
        <div className={styles.systemMessagePill}>
          <ShieldAlert size={14} className={styles.systemIcon} />
          <span>{message.content}</span>
        </div>
      </div>
    );
  }

  if (isProposal) {
    return (
      <div className={styles.systemMessageContainer}>
        <div className={`${styles.systemMessagePill} ${styles.proposalPill}`}>
          <MapPin size={14} className={styles.proposalIcon} />
          <div>
            <strong>Meetup Coordinate:</strong> {message.content}
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className={`${styles.bubbleRow} ${isOwn ? styles.ownRow : styles.companionRow}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className={`${styles.bubble} ${isOwn ? styles.ownBubble : styles.companionBubble}`}>
        {!isOwn && message.sender_name && (
          <div className={styles.bubbleSender}>{message.sender_name}</div>
        )}
        <div className={styles.bubbleContent}>{message.content}</div>
        <div className={styles.bubbleMeta}>
          <span className={styles.bubbleTime}>{timeString}</span>
          {isOwn && (
            <span className={styles.checkIcon}>
              {message.is_read ? (
                <CheckCheck size={13} color="#38BDF8" />
              ) : (
                <Check size={13} color="#94A3B8" />
              )}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
