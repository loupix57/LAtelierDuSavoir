import React, { useState } from 'react';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch('http://localhost:4000/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Inscription réussie ! Tu peux te connecter.');
        setForm({ name: '', email: '', password: '' });
      } else {
        setMessage(data.error || 'Erreur lors de l’inscription');
      }
    } catch (err) {
      setMessage('Erreur réseau');
    }
    setLoading(false);
  };

  return (
    <div className="atelier-page">
      <h2>Inscription</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
        <input
          type="text"
          name="name"
          placeholder="Ton prénom (optionnel)"
          value={form.name}
          onChange={handleChange}
          style={{ padding: '8px', borderRadius: '8px', border: '1px solid #e0c9a6', width: '80%' }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          style={{ padding: '8px', borderRadius: '8px', border: '1px solid #e0c9a6', width: '80%' }}
        />
        <input
          type="password"
          name="password"
          placeholder="Mot de passe"
          value={form.password}
          onChange={handleChange}
          required
          style={{ padding: '8px', borderRadius: '8px', border: '1px solid #e0c9a6', width: '80%' }}
        />
        <button type="submit" disabled={loading} style={{ padding: '10px 24px', borderRadius: '8px', border: 'none', background: '#e7cfa4', color: '#6d4c1c', fontWeight: 'bold', cursor: loading ? 'not-allowed' : 'pointer' }}>
          {loading ? 'Inscription...' : 'S’inscrire'}
        </button>
      </form>
      {message && <p style={{ marginTop: 18, color: message.includes('réussie') ? '#2e7d32' : '#a86c2c' }}>{message}</p>}
    </div>
  );
} 