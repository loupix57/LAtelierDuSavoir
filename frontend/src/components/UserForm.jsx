import React, { useState, useEffect } from 'react';

export default function UserForm({ initialValues = {}, onSubmit, onCancel, submitLabel = 'Ajouter', loading = false, isEdit = false }) {
  const [email, setEmail] = useState(initialValues.email || '');
  const [name, setName] = useState(initialValues.name || '');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState(initialValues.role || 'user');

  useEffect(() => {
    setEmail(initialValues.email || '');
    setName(initialValues.name || '');
    setRole(initialValues.role || 'user');
    setPassword('');
  }, [initialValues]);

  const handleSubmit = e => {
    e.preventDefault();
    if (!isEdit && !password) return;
    onSubmit(isEdit ? { email, name, role } : { email, name, password, role });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
      <label htmlFor="user-email" style={{ fontWeight: 500 }}>Email</label>
      <input id="user-email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required type="email" aria-label="Email de l'utilisateur" style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc' }} />
      <label htmlFor="user-name" style={{ fontWeight: 500 }}>Nom</label>
      <input id="user-name" value={name} onChange={e => setName(e.target.value)} placeholder="Nom" required aria-label="Nom de l'utilisateur" style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc' }} />
      {!isEdit && <><label htmlFor="user-password" style={{ fontWeight: 500 }}>Mot de passe</label><input id="user-password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mot de passe" required type="password" aria-label="Mot de passe" style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc' }} /></>}
      <label htmlFor="user-role" style={{ fontWeight: 500 }}>Rôle</label>
      <select id="user-role" value={role} onChange={e => setRole(e.target.value)} aria-label="Rôle de l'utilisateur" style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc' }}>
        <option value="user">Utilisateur</option>
        <option value="admin">Admin</option>
        <option value="auteur">Auteur</option>
      </select>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="submit" disabled={loading} style={{ padding: '8px 20px', borderRadius: 4, border: 'none', background: '#2e7d32', color: '#fff', fontWeight: 500, cursor: 'pointer' }}>{submitLabel}</button>
        {onCancel && <button type="button" onClick={onCancel} style={{ padding: '8px 20px', borderRadius: 4, border: 'none', background: '#a86c2c', color: '#fff', fontWeight: 500, cursor: 'pointer' }}>Annuler</button>}
      </div>
    </form>
  );
} 