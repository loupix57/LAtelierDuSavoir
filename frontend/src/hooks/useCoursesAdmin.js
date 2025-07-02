import { useState, useEffect } from 'react';

export default function useCoursesAdmin(token, user) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');
  const [editId, setEditId] = useState(null);
  const [formValues, setFormValues] = useState({});

  useEffect(() => {
    if (!user || user.role !== 'admin') return;
    setLoading(true);
    fetch('http://localhost:4000/api/courses', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setCourses(data);
        setLoading(false);
      });
  }, [token, user]);

  const reload = async () => {
    setLoading(true);
    const data = await fetch('http://localhost:4000/api/courses', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(r => r.json());
    setCourses(data);
    setLoading(false);
  };

  const handleAdd = async ({ title, description, content }) => {
    setMsg('');
    const res = await fetch('http://localhost:4000/api/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ title, description, content, created_by: user.id })
    });
    if (res.ok) {
      setMsg('Cours ajouté !');
      reload();
    } else {
      setMsg('Erreur lors de l’ajout');
    }
  };

  const handleEdit = (c) => {
    setEditId(c.id);
    setFormValues({ title: c.title, description: c.description || '', content: c.content || '' });
  };

  const handleUpdate = async ({ title, description, content }) => {
    setMsg('');
    const res = await fetch(`http://localhost:4000/api/courses/${editId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ title, description, content })
    });
    if (res.ok) {
      setEditId(null);
      setFormValues({});
      setMsg('Cours modifié !');
      reload();
    } else {
      setMsg('Erreur lors de la modification');
    }
  };

  const handleDelete = async id => {
    if (!window.confirm('Supprimer ce cours ?')) return;
    await fetch(`http://localhost:4000/api/courses/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    setCourses(courses.filter(c => c.id !== id));
  };

  return {
    courses,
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