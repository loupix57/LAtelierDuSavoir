import React from 'react';
import useAuth from '../../hooks/useAuth';
import useCoursesAdmin from '../../hooks/useCoursesAdmin';
import CourseForm from '../../components/CourseForm';
import CourseList from '../../components/CourseList';

export default function AdminCourses() {
  const { token, user } = useAuth();
  const {
    courses, loading, msg, editId, formValues,
    handleAdd, handleEdit, handleUpdate, handleDelete,
    setEditId, setFormValues
  } = useCoursesAdmin(token, user);

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="atelier-page">
      <h2>Gestion des cours</h2>
      {editId ? (
        <CourseForm
          initialValues={formValues}
          onSubmit={handleUpdate}
          onCancel={() => { setEditId(null); setFormValues({}); }}
          submitLabel="Modifier le cours"
        />
      ) : (
        <CourseForm onSubmit={handleAdd} submitLabel="Ajouter le cours" />
      )}
      {msg && <p style={{ color: msg.includes('ajouté') || msg.includes('modifié') ? '#2e7d32' : '#a86c2c' }}>{msg}</p>}
      <CourseList courses={courses} onEdit={handleEdit} onDelete={handleDelete} loading={loading} />
    </div>
  );
} 