import React from 'react';
import '../styles/theme.css';

export default function Home() {
  return (
    <div className="atelier-home">
      <h1>Bienvenue à l'Atelier Du Savoir</h1>
      <p>Découvre, apprends, progresse à ton rythme.</p>
      <div className="atelier-ambiance">
        <span role="img" aria-label="livre">📚</span>
        <span role="img" aria-label="lumière">💡</span>
        <span role="img" aria-label="outil">🛠️</span>
      </div>
    </div>
  );
} 