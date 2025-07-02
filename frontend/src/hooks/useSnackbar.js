import { useState, useCallback } from 'react';

export default function useSnackbar() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [type, setType] = useState('info');

  const showSnackbar = useCallback((msg, type = 'info') => {
    setMessage(msg);
    setType(type);
    setOpen(true);
  }, []);

  const hideSnackbar = useCallback(() => setOpen(false), []);

  return {
    open,
    message,
    type,
    showSnackbar,
    hideSnackbar
  };
} 