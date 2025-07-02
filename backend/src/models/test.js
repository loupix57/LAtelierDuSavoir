const db = require('../config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';

const Test = {
  create: (course_id, title, questions) => {
    return new Promise((resolve, reject) => {
      const q = 'INSERT INTO tests (course_id, title, questions) VALUES (?, ?, ?)';
      const values = [course_id, title, questions];
      if (isSQLite) {
        db.run(q, values, function(err) {
          if (err) return reject(err);
          resolve({ id: this.lastID, course_id, title, questions });
        });
      } else {
        db.query('INSERT INTO tests (course_id, title, questions) VALUES ($1, $2, $3) RETURNING *', values, (err, res) => {
          if (err) return reject(err);
          resolve(res.rows[0]);
        });
      }
    });
  },
  findById: (id) => {
    return new Promise((resolve, reject) => {
      if (isSQLite) {
        db.get('SELECT * FROM tests WHERE id = ?', [id], (err, row) => {
          if (err) return reject(err);
          resolve(row);
        });
      } else {
        db.query('SELECT * FROM tests WHERE id = $1', [id], (err, res) => {
          if (err) return reject(err);
          resolve(res.rows[0]);
        });
      }
    });
  },
  all: () => {
    return new Promise((resolve, reject) => {
      if (isSQLite) {
        db.all('SELECT * FROM tests', [], (err, rows) => {
          if (err) return reject(err);
          resolve(rows);
        });
      } else {
        db.query('SELECT * FROM tests', (err, res) => {
          if (err) return reject(err);
          resolve(res.rows);
        });
      }
    });
  }
};

module.exports = Test; 