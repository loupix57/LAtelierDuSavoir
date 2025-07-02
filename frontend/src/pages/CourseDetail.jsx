import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:4000/api/courses/${id}`)
      .then(res => res.json())
      .then(data => {
        setCourse(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="atelier-page"><p>Chargement...</p></div>;
  if (!course) return <div className="atelier-page"><p>Cours introuvable.</p></div>;

  return (
    <div className="atelier-page">
      <Link to="/catalogue" style={{ color: '#a86c2c', textDecoration: 'none', fontSize: '1rem' }}>← Retour au catalogue</Link>
      <h2>{course.title}</h2>
      <p style={{ color: '#6d4c1c', fontSize: '1.1rem' }}>{course.description}</p>
      <div style={{ marginTop: 24, textAlign: 'left', color: '#4d3a1a' }}>
        {course.content || <em>Pas encore de contenu détaillé pour ce cours.</em>}
      </div>
    </div>
  );
} 