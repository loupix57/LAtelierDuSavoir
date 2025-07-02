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
    <form onSubmit={handleSubmit} style={{ marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Titre" required />
      <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" required />
      <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Contenu" rows={4} />
      <button type="submit" disabled={loading}>{submitLabel}</button>
      {onCancel && <button type="button" onClick={onCancel}>Annuler</button>}
    </form>
  );
} 