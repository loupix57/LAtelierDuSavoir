import React from 'react';

export default function CourseList({ courses, onEdit, onDelete, loading }) {
  if (loading) return <p>Chargement...</p>;
  return (
    <ul style={{ listStyle: 'none', padding: 0, width: '100%' }}>
      {courses.map(c => (
        <li key={c.id} style={{ marginBottom: 16, borderBottom: '1px solid #e0c9a6', paddingBottom: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontWeight: 600 }}>{c.title}</span>
          <span style={{ color: '#6d4c1c', fontSize: 15 }}>{c.description}</span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
            <button onClick={() => onEdit(c)} aria-label={`Modifier ${c.title}`} style={{ color: '#2e7d32', background: 'none', border: '1px solid #2e7d32', borderRadius: 4, padding: '4px 12px', cursor: 'pointer', outline: 'none' }}>Modifier</button>
            <button onClick={() => onDelete(c.id)} aria-label={`Supprimer ${c.title}`} style={{ color: '#a86c2c', background: 'none', border: '1px solid #a86c2c', borderRadius: 4, padding: '4px 12px', cursor: 'pointer', outline: 'none' }}>Supprimer</button>
          </div>
        </li>
      ))}
    </ul>
  );
} 