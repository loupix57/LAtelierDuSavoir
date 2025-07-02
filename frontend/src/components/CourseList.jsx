import React from 'react';

export default function CourseList({ courses, onEdit, onDelete, loading }) {
  if (loading) return <p>Chargement...</p>;
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {courses.map(c => (
        <li key={c.id} style={{ marginBottom: 12, borderBottom: '1px solid #e0c9a6', paddingBottom: 8 }}>
          <b>{c.title}</b> <span style={{ color: '#6d4c1c' }}>{c.description}</span>
          <button onClick={() => onEdit(c)} style={{ marginLeft: 12, color: '#2e7d32', background: 'none', border: 'none', cursor: 'pointer' }}>Modifier</button>
          <button onClick={() => onDelete(c.id)} style={{ marginLeft: 8, color: '#a86c2c', background: 'none', border: 'none', cursor: 'pointer' }}>Supprimer</button>
        </li>
      ))}
    </ul>
  );
} 