import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/theme.css';

export default function CourseCard({ id, title, description }) {
  const navigate = useNavigate();
  return (
    <div
      className="atelier-course-card"
      onClick={() => navigate(`/course/${id}`)}
      style={{ cursor: 'pointer' }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
} 