import React, { useEffect, useState } from 'react';
import useAuth from '../../hooks/useAuth';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

export default function AdminStats() {
  const { token, user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.id !== 1) return;
    setLoading(true);
    fetch('http://localhost:4000/api/admin/stats', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      });
  }, [token, user]);

  if (!user || user.id !== 1) return null;

  const chartData = stats ? {
    labels: ['Utilisateurs', 'Cours', 'Formations', 'Paiements'],
    datasets: [
      {
        label: 'Nombre',
        data: [stats.users, stats.courses, stats.formations, stats.payments],
        backgroundColor: [
          '#a86c2c',
          '#e7cfa4',
          '#6d4c1c',
          '#2e7d32'
        ],
      },
    ],
  } : null;

  return (
    <div className="atelier-page">
      <h2>Stats & Dashboard</h2>
      {loading ? <p>Chargement...</p> : stats && (
        <>
          <ul style={{ listStyle: 'none', padding: 0, fontSize: '1.1rem' }}>
            <li><b>Utilisateurs inscrits :</b> {stats.users}</li>
            <li><b>Cours créés :</b> {stats.courses}</li>
            <li><b>Formations créées :</b> {stats.formations}</li>
            <li><b>Paiements enregistrés :</b> {stats.payments}</li>
          </ul>
          <div style={{ maxWidth: 500, margin: '32px auto' }}>
            <Bar data={chartData} options={{
              responsive: true,
              plugins: { legend: { display: false }, title: { display: true, text: 'Vue globale' } }
            }} />
          </div>
          <div style={{ maxWidth: 350, margin: '32px auto' }}>
            <Pie data={chartData} options={{
              plugins: { legend: { position: 'bottom' }, title: { display: true, text: 'Répartition' } }
            }} />
          </div>
        </>
      )}
    </div>
  );
} 