import React, { useEffect, useState } from 'react';
import useAuth from '../../hooks/useAuth';

export default function AdminCourses() {
  const { token, user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!user || user.id !== 1) return;
    setLoading(true);
    fetch('http://localhost:4000/api/courses', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setCourses(data);
        setLoading(false);
      });
  }, [token, user]);

  const handleAdd = async e => {
    e.preventDefault();
    setMsg('');
    const res = await fetch('http://localhost:4000/api/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ title, description, content, created_by: user.id })
    });
    if (res.ok) {
      setTitle(''); setDescription(''); setContent('');
      setMsg('Cours ajouté !');
      // Recharge la liste
      const data = await fetch('http://localhost:4000/api/courses', {
        headers: { Authorization: `Bearer ${token}` }
      }).then(r => r.json());
      setCourses(data);
    } else {
      setMsg('Erreur lors de l’ajout');
    }
  };

  const handleDelete = async id => {
    if (!window.confirm('Supprimer ce cours ?')) return;
    await fetch(`http://localhost:4000/api/courses/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    setCourses(courses.filter(c => c.id !== id));
  };

  if (!user || user.id !== 1) return null;

  return (
    <div className="atelier-page">
      <h2>Gestion des cours</h2>
      <form onSubmit={handleAdd} style={{ marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Titre" required />
        <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" required />
        <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Contenu" rows={4} />
        <button type="submit">Ajouter le cours</button>
      </form>
      {msg && <p style={{ color: msg.includes('ajouté') ? '#2e7d32' : '#a86c2c' }}>{msg}</p>}
      {loading ? <p>Chargement...</p> : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {courses.map(c => (
            <li key={c.id} style={{ marginBottom: 12, borderBottom: '1px solid #e0c9a6', paddingBottom: 8 }}>
              <b>{c.title}</b> <span style={{ color: '#6d4c1c' }}>{c.description}</span>
              <button onClick={() => handleDelete(c.id)} style={{ marginLeft: 18, color: '#a86c2c', background: 'none', border: 'none', cursor: 'pointer' }}>Supprimer</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
} 