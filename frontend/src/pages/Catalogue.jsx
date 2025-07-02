import React, { useEffect, useState } from 'react';
import CourseCard from '../components/CourseCard';

export default function Catalogue() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const limit = 5;

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:4000/api/courses?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`)
      .then(res => res.json())
      .then(data => {
        setCourses(data);
        setHasMore(data.length === limit);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [page, search]);

  const handleSearch = e => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <div className="atelier-page">
      <h2>Catalogue des cours</h2>
      <input
        type="text"
        placeholder="Rechercher un cours..."
        value={search}
        onChange={handleSearch}
        style={{
          padding: '8px 12px',
          borderRadius: '8px',
          border: '1px solid #e0c9a6',
          marginBottom: '18px',
          width: '80%'
        }}
      />
      {loading ? <p>Chargement...</p> : (
        courses.length === 0 ? <p>Aucun cours trouvé.</p> :
        <>
          {courses.map(c => <CourseCard key={c.id} title={c.title} description={c.description} />)}
          <div style={{ marginTop: 18 }}>
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              style={{ marginRight: 10, padding: '8px 16px', borderRadius: '8px', border: 'none', background: '#e7cfa4', color: '#6d4c1c', cursor: page === 1 ? 'not-allowed' : 'pointer' }}
            >
              Précédent
            </button>
            <button
              onClick={() => setPage(p => p + 1)}
              disabled={!hasMore}
              style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: '#e7cfa4', color: '#6d4c1c', cursor: !hasMore ? 'not-allowed' : 'pointer' }}
            >
              Suivant
            </button>
          </div>
        </>
      )}
    </div>
  );
} 