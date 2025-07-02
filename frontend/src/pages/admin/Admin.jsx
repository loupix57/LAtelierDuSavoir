import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

export default function Admin() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Ici, on suppose que l'admin est le premier user (à améliorer plus tard)
    if (!user || user.id !== 1) navigate('/');
  }, [user, navigate]);

  if (!user || user.id !== 1) return null;

  return (
    <div className="atelier-page">
      <h2>Admin - Atelier Du Savoir</h2>
      <nav style={{ margin: '24px 0', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Link to="/admin/courses">Gérer les cours</Link>
        <Link to="/admin/formations">Gérer les formations</Link>
        <Link to="/admin/users">Gérer les utilisateurs</Link>
        <Link to="/admin/stats">Stats & Dashboard</Link>
      </nav>
      <p style={{ color: '#a86c2c', marginTop: 32 }}>Ici tu peux tout piloter, ajouter/modifier/supprimer des contenus, voir les stats, etc.</p>
    </div>
  );
} 