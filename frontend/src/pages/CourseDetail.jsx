import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const COURSE_PRICE = 19.99; // Prix fictif, à adapter si besoin

export default function CourseDetail() {
  const { id } = useParams();
  const { token } = useAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [hasAccess, setHasAccess] = useState(true);
  const [buyMsg, setBuyMsg] = useState('');
  const [buying, setBuying] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setError('');
    setBuyMsg('');
    fetch(`http://localhost:4000/api/courses/${id}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    })
      .then(async res => {
        if (res.status === 403) {
          setHasAccess(false);
          setLoading(false);
          return;
        }
        if (!res.ok) {
          setError('Cours introuvable ou erreur serveur');
          setLoading(false);
          return;
        }
        const data = await res.json();
        setCourse(data);
        setHasAccess(true);
        setLoading(false);
      })
      .catch(() => {
        setError('Erreur réseau');
        setLoading(false);
      });
  }, [id, token]);

  const handleBuy = async () => {
    setBuyMsg('');
    setBuying(true);
    try {
      const res = await fetch('http://localhost:4000/api/payments/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          courseId: id,
          courseTitle: course?.title || 'Cours Atelier',
          price: COURSE_PRICE
        })
      });
      const data = await res.json();
      if (res.ok && data.url) {
        window.location.href = data.url;
      } else {
        setBuyMsg(data.error || 'Erreur lors de la création du paiement');
      }
    } catch (err) {
      setBuyMsg('Erreur réseau');
    }
    setBuying(false);
  };

  if (loading) return <div className="atelier-page"><p>Chargement...</p></div>;
  if (error) return <div className="atelier-page"><p>{error}</p></div>;

  return (
    <div className="atelier-page">
      <Link to="/catalogue" style={{ color: '#a86c2c', textDecoration: 'none', fontSize: '1rem' }}>← Retour au catalogue</Link>
      <h2>{course?.title}</h2>
      <p style={{ color: '#6d4c1c', fontSize: '1.1rem' }}>{course?.description}</p>
      {!hasAccess ? (
        <>
          <p style={{ color: '#a86c2c', marginTop: 24 }}>Tu as atteint la limite de cours gratuits.</p>
          <button onClick={handleBuy} disabled={buying} style={{ marginTop: 12, padding: '10px 24px', borderRadius: '8px', border: 'none', background: '#e7cfa4', color: '#6d4c1c', fontWeight: 'bold', cursor: buying ? 'not-allowed' : 'pointer' }}>
            {buying ? 'Redirection...' : `Acheter ce cours (${COURSE_PRICE} €)`}
          </button>
          {buyMsg && <p style={{ marginTop: 12, color: buyMsg.includes('débloqué') ? '#2e7d32' : '#a86c2c' }}>{buyMsg}</p>}
        </>
      ) : (
        <div style={{ marginTop: 24, textAlign: 'left', color: '#4d3a1a' }}>
          {course?.content || <em>Pas encore de contenu détaillé pour ce cours.</em>}
        </div>
      )}
    </div>
  );
} 