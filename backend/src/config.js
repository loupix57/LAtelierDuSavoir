const env = process.env.NODE_ENV || 'development';
const config = require(`../../environnement/${env}.js`);

let db = null;
if (config.DATABASE.client === 'postgres') {
  const { Pool } = require('pg');
  db = new Pool({
    connectionString: config.DATABASE.postgresUrl,
  });
} else {
  const sqlite3 = require('sqlite3').verbose();
  const path = require('path');
  const dbPath = path.resolve(__dirname, config.DATABASE.sqlitePath);
  db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
      console.error('Erreur de connexion à SQLite:', err.message);
    } else {
      console.log(`Connecté à SQLite (${env}) :`, dbPath);
    }
  });
}

module.exports = db;
module.exports.config = config; 