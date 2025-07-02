import { useState, useEffect } from 'react';

export default function useUsersAdmin(token, user) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');
  const [editId, setEditId] = useState(null);
  const [formValues, setFormValues] = useState({});

  useEffect(() => {
    if (!user || user.role !== 'admin') return;
    setLoading(true);
    fetch('http://localhost:4000/api/users', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, [token, user]);

  const reload = async () => {
    setLoading(true);
    const data = await fetch('http://localhost:4000/api/users', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(r => r.json());
    setUsers(data);
    setLoading(false);
  };

  const handleAdd = async ({ email, name, password, role }) => {
    setMsg('');
    const res = await fetch('http://localhost:4000/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ email, name, password, role })
    });
    if (res.ok) {
      setMsg('Utilisateur ajouté !');
      reload();
    } else {
      setMsg('Erreur lors de l’ajout');
    }
  };

  const handleEdit = (u) => {
    setEditId(u.id);
    setFormValues({ email: u.email, name: u.name || '', role: u.role || '' });
  };

  const handleUpdate = async ({ email, name, role }) => {
    setMsg('');
    const res = await fetch(`http://localhost:4000/api/users/${editId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ email, name, role })
    });
    if (res.ok) {
      setEditId(null);
      setFormValues({});
      setMsg('Utilisateur modifié !');
      reload();
    } else {
      setMsg('Erreur lors de la modification');
    }
  };

  const handleDelete = async id => {
    if (!window.confirm('Supprimer cet utilisateur ?')) return;
    await fetch(`http://localhost:4000/api/users/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    setUsers(users.filter(u => u.id !== id));
  };

  return {
    users,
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