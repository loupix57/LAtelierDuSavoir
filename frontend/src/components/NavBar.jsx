import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/theme.css';

export default function NavBar() {
  return (
    <nav className="atelier-navbar">
      <Link to="/" className="atelier-logo">Atelier Du Savoir</Link>
      <div className="atelier-links">
        <Link to="/catalogue">Catalogue</Link>
        <Link to="/login">Connexion</Link>
        <Link to="/profile">Profil</Link>
      </div>
    </nav>
  );
} 