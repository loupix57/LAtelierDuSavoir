import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="atelier-page">
      <h2>Mon profil</h2>
      <p>Bienvenue, <b>{user.name || user.email}</b> !</p>
      <p>Email : {user.email}</p>
      <p>Inscrit depuis : {user.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}</p>
      {/* Tu pourras ajouter la progression, les achats, etc. ici */}
    </div>
  );
} 