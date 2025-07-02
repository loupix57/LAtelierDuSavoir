import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import '../styles/theme.css';

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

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
      </div>
    </nav>
  );
} 