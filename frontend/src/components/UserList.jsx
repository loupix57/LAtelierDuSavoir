import React from 'react';

export default function UserList({ users, onEdit, onDelete, loading }) {
  if (loading) return <p>Chargement...</p>;
  return (
    <ul style={{ listStyle: 'none', padding: 0, width: '100%' }}>
      {users.map(u => (
        <li key={u.id} style={{ marginBottom: 16, borderBottom: '1px solid #e0c9a6', paddingBottom: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontWeight: 600 }}>{u.name}</span>
          <span style={{ color: '#6d4c1c', fontSize: 15 }}>{u.email}</span> <span style={{ color: '#888', fontSize: 13 }}>({u.role})</span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
            <button onClick={() => onEdit(u)} aria-label={`Modifier ${u.name}`} style={{ color: '#2e7d32', background: 'none', border: '1px solid #2e7d32', borderRadius: 4, padding: '4px 12px', cursor: 'pointer', outline: 'none' }}>Modifier</button>
            <button onClick={() => onDelete(u.id)} aria-label={`Supprimer ${u.name}`} style={{ color: '#a86c2c', background: 'none', border: '1px solid #a86c2c', borderRadius: 4, padding: '4px 12px', cursor: 'pointer', outline: 'none' }}>Supprimer</button>
          </div>
        </li>
      ))}
    </ul>
  );
} 