import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import '../styles/theme.css';

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => window.localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.body.setAttribute('data-theme', dark ? 'dark' : '');
    window.localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="atelier-navbar">
      <Link to="/" className="atelier-logo">Atelier Du Savoir</Link>
      <div className="atelier-links">
        <Link to="/catalogue">Catalogue</Link>
        {user ? (
          <>
            <Link to="/profile">Profil</Link>
            <button onClick={handleLogout} style={{ marginLeft: 18, background: 'none', border: 'none', color: '#a86c2c', fontWeight: 'bold', cursor: 'pointer' }}>Déconnexion</button>
          </>
        ) : (
          <>
            <Link to="/login">Connexion</Link>
            <Link to="/signup">Inscription</Link>
          </>
        )}
        <button
          aria-label={dark ? 'Passer en mode clair' : 'Passer en mode sombre'}
          onClick={() => setDark(d => !d)}
          style={{
            background: 'none',
            border: '1px solid var(--color-border)',
            borderRadius: 20,
            padding: '4px 14px',
            cursor: 'pointer',
            color: 'var(--color-text)',
            fontWeight: 500
          }}
        >
          {dark ? '☀️ Clair' : '🌙 Sombre'}
        </button>
      </div>
    </nav>
  );
} 