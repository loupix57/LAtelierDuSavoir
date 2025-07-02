import React, { useContext } from 'react';
import useAuth from '../../hooks/useAuth';
import useCoursesAdmin from '../../hooks/useCoursesAdmin';
import CourseForm from '../../components/CourseForm';
import CourseList from '../../components/CourseList';
import { SnackbarContext } from '../../App';

export default function AdminCourses() {
  const { token, user } = useAuth();
  const showSnackbar = useContext(SnackbarContext);
  const {
    courses, loading, msg, editId, formValues,
    handleAdd, handleEdit, handleUpdate, handleDelete,
    setEditId, setFormValues, setMsg
  } = useCoursesAdmin(token, user);

  // Affiche le snackbar à chaque message
  React.useEffect(() => {
    if (msg) {
      showSnackbar(msg, msg.includes('ajouté') || msg.includes('modifié') ? 'success' : 'error');
    setMsg('');
    }
  }, [msg, showSnackbar, setMsg]);

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="atelier-page" style={{ maxWidth: 600, margin: '0 auto', padding: 16 }}>
      <h2 style={{ marginBottom: 24 }}>Gestion des cours</h2>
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
      <CourseList courses={courses} onEdit={handleEdit} onDelete={handleDelete} loading={loading} />
    </div>
  );
} 