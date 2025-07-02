import React, { useEffect, useRef } from 'react';

export default function Modal({ open, onClose, children, title }) {
  const ref = useRef();

  useEffect(() => {
    if (!open) return;
    const focusable = ref.current.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (focusable.length) focusable[0].focus();

    const handleKeyDown = e => {
      if (e.key === 'Escape') {
        onClose && onClose();
      }
      if (e.key === 'Tab') {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };
    ref.current.addEventListener('keydown', handleKeyDown);
    return () => ref.current && ref.current.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Dialogue'}
      tabIndex={-1}
      ref={ref}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: 'rgba(0,0,0,0.35)',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ background: 'var(--color-bg)', color: 'var(--color-text)', borderRadius: 12, minWidth: 320, maxWidth: '90vw', padding: 32, boxShadow: '0 4px 32px #0002', outline: 'none', position: 'relative' }}>
        {title && <h3 style={{ marginTop: 0 }}>{title}</h3>}
        {children}
        <button onClick={onClose} aria-label="Fermer la modale" style={{ position: 'absolute', top: 12, right: 12, background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: 'var(--color-text)' }}>×</button>
      </div>
    </div>
  );
} 