'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import styles from './Avatar.module.css';

export interface AvatarProps {
  src?: string | null;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  isOnline?: boolean;
  withGradientBorder?: boolean;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name = '',
  size = 'md',
  isOnline = false,
  withGradientBorder = false,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  const getInitials = (n: string) => {
    if (!n) return 'U';
    const parts = n.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return n.slice(0, 2).toUpperCase();
  };

  const dimensionMap = {
    xs: 28,
    sm: 36,
    md: 44,
    lg: 56,
    xl: 72,
  };

  return (
    <div
      className={`${styles.avatarWrapper} ${
        withGradientBorder ? styles.gradientBorder : ''
      } ${className}`}
    >
      <div className={`${styles.avatar} ${styles[size]}`}>
        {src && !imgError ? (
          <Image
            src={src}
            alt={name || 'User avatar'}
            width={dimensionMap[size]}
            height={dimensionMap[size]}
            className={styles.image}
            onError={() => setImgError(true)}
          />
        ) : (
          <span>{getInitials(name)}</span>
        )}
      </div>
      {isOnline && <span className={styles.onlineBadge} aria-label="Online status" />}
    </div>
  );
};
