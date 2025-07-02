import React, { useState, useEffect } from 'react';

export default function CourseForm({ initialValues = {}, onSubmit, onCancel, submitLabel = 'Ajouter', loading = false }) {
  const [title, setTitle] = useState(initialValues.title || '');
  const [description, setDescription] = useState(initialValues.description || '');
  const [content, setContent] = useState(initialValues.content || '');

  useEffect(() => {
    setTitle(initialValues.title || '');
    setDescription(initialValues.description || '');
    setContent(initialValues.content || '');
  }, [initialValues]);

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit({ title, description, content });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
      <label htmlFor="course-title" style={{ fontWeight: 500 }}>Titre</label>
      <input id="course-title" value={title} onChange={e => setTitle(e.target.value)} placeholder="Titre" required aria-label="Titre du cours" style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc' }} />
      <label htmlFor="course-description" style={{ fontWeight: 500 }}>Description</label>
      <input id="course-description" value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" required aria-label="Description du cours" style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc' }} />
      <label htmlFor="course-content" style={{ fontWeight: 500 }}>Contenu</label>
      <textarea id="course-content" value={content} onChange={e => setContent(e.target.value)} placeholder="Contenu" rows={4} aria-label="Contenu du cours" style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc', resize: 'vertical' }} />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="submit" disabled={loading} style={{ padding: '8px 20px', borderRadius: 4, border: 'none', background: '#2e7d32', color: '#fff', fontWeight: 500, cursor: 'pointer' }}>{submitLabel}</button>
        {onCancel && <button type="button" onClick={onCancel} style={{ padding: '8px 20px', borderRadius: 4, border: 'none', background: '#a86c2c', color: '#fff', fontWeight: 500, cursor: 'pointer' }}>Annuler</button>}
      </div>
    </form>
  );
} 