import { useState, useEffect } from 'react';

export default function useFormationsAdmin(token, user) {
  const [formations, setFormations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');
  const [editId, setEditId] = useState(null);
  const [formValues, setFormValues] = useState({});

  useEffect(() => {
    if (!user || user.role !== 'admin') return;
    setLoading(true);
    fetch('http://localhost:4000/api/formations', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setFormations(data);
        setLoading(false);
      });
  }, [token, user]);

  const reload = async () => {
    setLoading(true);
    const data = await fetch('http://localhost:4000/api/formations', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(r => r.json());
    setFormations(data);
    setLoading(false);
  };

  const handleAdd = async ({ title, description }) => {
    setMsg('');
    const res = await fetch('http://localhost:4000/api/formations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ title, description })
    });
    if (res.ok) {
      setMsg('Formation ajoutée !');
      reload();
    } else {
      setMsg('Erreur lors de l’ajout');
    }
  };

  const handleEdit = (f) => {
    setEditId(f.id);
    setFormValues({ title: f.title, description: f.description || '' });
  };

  const handleUpdate = async ({ title, description }) => {
    setMsg('');
    const res = await fetch(`http://localhost:4000/api/formations/${editId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ title, description })
    });
    if (res.ok) {
      setEditId(null);
      setFormValues({});
      setMsg('Formation modifiée !');
      reload();
    } else {
      setMsg('Erreur lors de la modification');
    }
  };

  const handleDelete = async id => {
    if (!window.confirm('Supprimer cette formation ?')) return;
    await fetch(`http://localhost:4000/api/formations/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    setFormations(formations.filter(f => f.id !== id));
  };

  return {
    formations,
    loading,
    msg,
    editId,
    formValues,
    handleAdd,
    handleEdit,
    handleUpdate,
    handleDelete,
    setEditId,
    setFormValues,
    setMsg
  };
} 