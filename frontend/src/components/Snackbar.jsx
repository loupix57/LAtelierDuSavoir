import React, { useEffect, useRef } from 'react';

export default function Snackbar({ open, message, type = 'info', onClose, duration = 3000 }) {
  const ref = useRef();
  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        onClose && onClose();
      }, duration);
      if (ref.current) ref.current.focus();
      return () => clearTimeout(timer);
    }
  }, [open, duration, onClose]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      tabIndex={0}
      role="alert"
      aria-live="assertive"
      className={type === 'error' ? 'snackbar-error' : 'snackbar-success'}
      style={{
        position: 'fixed',
        bottom: 24,
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'var(--color-success)',
        color: '#fff',
        padding: '12px 32px',
        borderRadius: 8,
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        zIndex: 1000,
        fontWeight: 500,
        fontSize: 16,
        outline: 'none',
        minWidth: 200,
        textAlign: 'center'
      }}
    >
      {message}
    </div>
  );
} 