'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertOctagon, RotateCcw, Home } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[ErrorBoundary caught error]:', error, errorInfo);
  }

  public handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '400px',
            padding: '2rem',
            textAlign: 'center',
            background: 'rgba(15, 23, 42, 0.7)',
            borderRadius: '16px',
            border: '1px solid rgba(239, 68, 68, 0.25)',
            margin: '2rem auto',
            maxWidth: '540px',
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: 'rgba(239, 68, 68, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#EF4444',
              marginBottom: '1rem',
            }}
          >
            <AlertOctagon size={28} />
          </div>

          <h2 style={{ color: '#F8FAFC', fontSize: '1.25rem', margin: '0 0 0.5rem 0' }}>
            Something went wrong
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '0.875rem', margin: '0 0 1.5rem 0', lineHeight: 1.5 }}>
            {this.state.error?.message ||
              'An unexpected application state occurred while rendering this module.'}
          </p>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Button
              variant="secondary"
              size="md"
              leftIcon={<RotateCcw size={16} />}
              onClick={this.handleReset}
            >
              Try Again
            </Button>
            <Button
              variant="primary"
              size="md"
              leftIcon={<Home size={16} />}
              onClick={() => {
                if (typeof window !== 'undefined') window.location.href = '/dashboard';
              }}
            >
              Dashboard
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
