import React from 'react';

export default function FormationList({ formations, onEdit, onDelete, loading }) {
  if (loading) return <p>Chargement...</p>;
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {formations.map(f => (
        <li key={f.id} style={{ marginBottom: 12, borderBottom: '1px solid #e0c9a6', paddingBottom: 8 }}>
          <b>{f.title}</b> <span style={{ color: '#6d4c1c' }}>{f.description}</span>
          <button onClick={() => onEdit(f)} style={{ marginLeft: 12, color: '#2e7d32', background: 'none', border: 'none', cursor: 'pointer' }}>Modifier</button>
          <button onClick={() => onDelete(f.id)} style={{ marginLeft: 8, color: '#a86c2c', background: 'none', border: 'none', cursor: 'pointer' }}>Supprimer</button>
        </li>
      ))}
    </ul>
  );
} 