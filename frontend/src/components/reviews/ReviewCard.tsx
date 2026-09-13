'use client';

import React from 'react';
import { Review } from '@/lib/api/reviews.api';
import { Avatar } from '@/components/ui/Avatar';
import { StarRating } from './StarRating';
import styles from './review.module.css';

export interface ReviewCardProps {
  review: Review;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  const formattedDate = React.useMemo(() => {
    try {
      return new Date(review.created_at).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return 'Recent';
    }
  }, [review.created_at]);

  return (
    <div className={styles.reviewCard}>
      <div className={styles.reviewHeader}>
        <div className={styles.reviewerInfo}>
          <Avatar
            name={review.reviewer?.name || 'Fellow Traveler'}
            src={review.reviewer?.avatar_url}
            size="sm"
          />
          <div>
            <div className={styles.reviewerName}>
              {review.reviewer?.name || 'Verified Rider'}
            </div>
            <div className={styles.reviewDate}>{formattedDate}</div>
          </div>
        </div>
        <StarRating value={review.rating} size={16} />
      </div>

      {review.comment && (
        <p className={styles.reviewComment}>&ldquo;{review.comment}&rdquo;</p>
      )}
    </div>
  );
};
