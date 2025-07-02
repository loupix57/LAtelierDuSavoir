require('dotenv').config();

const env = process.env.NODE_ENV || 'development';

let db = null;

if (env === 'production') {
  // Connexion PostgreSQL
  const { Pool } = require('pg');
  db = new Pool({
    connectionString: process.env.DATABASE_URL,
  });
} else {
  // Connexion SQLite
  const sqlite3 = require('sqlite3').verbose();
  const path = require('path');
  const dbPath = path.resolve(__dirname, `../db/${env}.sqlite3`);
  db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
      console.error('Erreur de connexion à SQLite:', err.message);
    } else {
      console.log(`Connecté à SQLite (${env}) :`, dbPath);
    }
  });
}

module.exports = db; 