import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem('token', data.token);
        setMessage('Connexion réussie !');
        setTimeout(() => navigate('/profile'), 800);
      } else {
        setMessage(data.error || 'Erreur lors de la connexion');
      }
    } catch (err) {
      setMessage('Erreur réseau');
    }
    setLoading(false);
  };

  return (
    <div className="atelier-page">
      <h2>Connexion</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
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
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>
      <Link to="/forgot-password" style={{ marginTop: 18, color: '#a86c2c', textDecoration: 'underline', fontSize: '1rem' }}>
        Mot de passe oublié ?
      </Link>
      {message && <p style={{ marginTop: 18, color: message.includes('réussie') ? '#2e7d32' : '#a86c2c' }}>{message}</p>}
    </div>
  );
} 