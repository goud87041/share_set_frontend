'use client';

import React, { useState } from 'react';
import { Star } from 'lucide-react';
import styles from './review.module.css';

export interface StarRatingProps {
  value: number;
  interactive?: boolean;
  onChange?: (rating: number) => void;
  size?: number;
  showValueText?: boolean;
}

export const StarRating: React.FC<StarRatingProps> = ({
  value,
  interactive = false,
  onChange,
  size = 20,
  showValueText = false,
}) => {
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  const activeValue = hoverValue !== null ? hoverValue : value;

  return (
    <div className={styles.starContainer}>
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const isFilled = activeValue >= starIndex;

        if (interactive) {
          return (
            <button
              key={starIndex}
              type="button"
              className={styles.starInteractive}
              onMouseEnter={() => setHoverValue(starIndex)}
              onMouseLeave={() => setHoverValue(null)}
              onClick={() => onChange?.(starIndex)}
            >
              <Star
                size={size}
                className={isFilled ? styles.starFilled : styles.starEmpty}
              />
            </button>
          );
        }

        return (
          <Star
            key={starIndex}
            size={size}
            className={isFilled ? styles.starFilled : styles.starEmpty}
          />
        );
      })}

      {showValueText && (
        <span className={styles.ratingValueText}>
          {Number(value).toFixed(1)}
        </span>
      )}
    </div>
  );
};
