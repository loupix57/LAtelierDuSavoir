const db = require('../config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';

const Course = {
  create: (title, description, content, created_by) => {
    return new Promise((resolve, reject) => {
      const q = 'INSERT INTO courses (title, description, content, created_by) VALUES (?, ?, ?, ?)';
      const values = [title, description, content, created_by];
      if (isSQLite) {
        db.run(q, values, function(err) {
          if (err) return reject(err);
          resolve({ id: this.lastID, title, description, content, created_by });
        });
      } else {
        db.query('INSERT INTO courses (title, description, content, created_by) VALUES ($1, $2, $3, $4) RETURNING *', values, (err, res) => {
          if (err) return reject(err);
          resolve(res.rows[0]);
        });
      }
    });
  },
  findById: (id) => {
    return new Promise((resolve, reject) => {
      if (isSQLite) {
        db.get('SELECT * FROM courses WHERE id = ?', [id], (err, row) => {
          if (err) return reject(err);
          resolve(row);
        });
      } else {
        db.query('SELECT * FROM courses WHERE id = $1', [id], (err, res) => {
          if (err) return reject(err);
          resolve(res.rows[0]);
        });
      }
    });
  },
  all: () => {
    return new Promise((resolve, reject) => {
      if (isSQLite) {
        db.all('SELECT * FROM courses', [], (err, rows) => {
          if (err) return reject(err);
          resolve(rows);
        });
      } else {
        db.query('SELECT * FROM courses', (err, res) => {
          if (err) return reject(err);
          resolve(res.rows);
        });
      }
    });
  }
};

module.exports = Course; 