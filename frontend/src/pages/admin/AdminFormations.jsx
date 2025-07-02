import React from 'react';
import useAuth from '../../hooks/useAuth';
import useFormationsAdmin from '../../hooks/useFormationsAdmin';
import FormationForm from '../../components/FormationForm';
import FormationList from '../../components/FormationList';

export default function AdminFormations() {
  const { token, user } = useAuth();
  const {
    formations, loading, msg, editId, formValues,
    handleAdd, handleEdit, handleUpdate, handleDelete,
    setEditId, setFormValues
  } = useFormationsAdmin(token, user);

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="atelier-page">
      <h2>Gestion des formations</h2>
      {editId ? (
        <FormationForm
          initialValues={formValues}
          onSubmit={handleUpdate}
          onCancel={() => { setEditId(null); setFormValues({}); }}
          submitLabel="Modifier la formation"
        />
      ) : (
        <FormationForm onSubmit={handleAdd} submitLabel="Ajouter la formation" />
      )}
      {msg && <p style={{ color: msg.includes('ajoutée') || msg.includes('modifiée') ? '#2e7d32' : '#a86c2c' }}>{msg}</p>}
      <FormationList formations={formations} onEdit={handleEdit} onDelete={handleDelete} loading={loading} />
    </div>
  );
} 