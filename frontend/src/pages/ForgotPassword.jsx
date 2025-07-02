import React, { useState } from 'react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      // Ici, on suppose que l'API backend existe (à faire côté backend)
      const res = await fetch('http://localhost:4000/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Si cet email existe, un lien de réinitialisation a été envoyé.');
        setEmail('');
      } else {
        setMessage(data.error || 'Erreur lors de la demande');
      }
    } catch (err) {
      setMessage('Erreur réseau');
    }
    setLoading(false);
  };

  return (
    <div className="atelier-page">
      <h2>Mot de passe oublié</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
        <input
          type="email"
          placeholder="Ton email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{ padding: '8px', borderRadius: '8px', border: '1px solid #e0c9a6', width: '80%' }}
        />
        <button type="submit" disabled={loading} style={{ padding: '10px 24px', borderRadius: '8px', border: 'none', background: '#e7cfa4', color: '#6d4c1c', fontWeight: 'bold', cursor: loading ? 'not-allowed' : 'pointer' }}>
          {loading ? 'Envoi...' : 'Envoyer'}
        </button>
      </form>
      {message && <p style={{ marginTop: 18, color: '#a86c2c' }}>{message}</p>}
    </div>
  );
} 