const db = require('../config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';

const User = {
  create: (email, password, name) => {
    return new Promise((resolve, reject) => {
      const q = 'INSERT INTO users (email, password, name) VALUES (?, ?, ?)';
      const values = [email, password, name];
      if (isSQLite) {
        db.run(q, values, function(err) {
          if (err) return reject(err);
          resolve({ id: this.lastID, email, name });
        });
      } else {
        db.query('INSERT INTO users (email, password, name) VALUES ($1, $2, $3) RETURNING *', values, (err, res) => {
          if (err) return reject(err);
          resolve(res.rows[0]);
        });
      }
    });
  },
  findById: (id) => {
    return new Promise((resolve, reject) => {
      if (isSQLite) {
        db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
          if (err) return reject(err);
          resolve(row);
        });
      } else {
        db.query('SELECT * FROM users WHERE id = $1', [id], (err, res) => {
          if (err) return reject(err);
          resolve(res.rows[0]);
        });
      }
    });
  },
  findByEmail: (email) => {
    return new Promise((resolve, reject) => {
      if (isSQLite) {
        db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
          if (err) return reject(err);
          resolve(row);
        });
      } else {
        db.query('SELECT * FROM users WHERE email = $1', [email], (err, res) => {
          if (err) return reject(err);
          resolve(res.rows[0]);
        });
      }
    });
  },
  all: () => {
    return new Promise((resolve, reject) => {
      if (isSQLite) {
        db.all('SELECT * FROM users', [], (err, rows) => {
          if (err) return reject(err);
          resolve(rows);
        });
      } else {
        db.query('SELECT * FROM users', (err, res) => {
          if (err) return reject(err);
          resolve(res.rows);
        });
      }
    });
  }
};

module.exports = User; 