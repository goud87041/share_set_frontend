'use client';

import React, { forwardRef, InputHTMLAttributes } from 'react';
import styles from './Input.module.css';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isPhone?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      isPhone = false,
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className={styles.inputWrapper}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
          </label>
        )}
        <div
          className={`${styles.inputContainer} ${error ? styles.hasError : ''} ${className}`}
        >
          {isPhone ? (
            <span className={styles.phonePrefix}>🇮🇳 +91</span>
          ) : (
            leftIcon && <span className={styles.prefix}>{leftIcon}</span>
          )}
          <input
            id={inputId}
            ref={ref}
            className={styles.input}
            {...props}
          />
          {rightIcon && <span className={styles.suffix}>{rightIcon}</span>}
        </div>
        {error ? (
          <span className={styles.errorText}>{error}</span>
        ) : helperText ? (
          <span className={styles.helperText}>{helperText}</span>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
