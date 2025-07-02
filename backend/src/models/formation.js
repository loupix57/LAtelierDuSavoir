const db = require('../config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';

const Formation = {
  create: (title, description) => {
    return new Promise((resolve, reject) => {
      const q = 'INSERT INTO formations (title, description) VALUES (?, ?)';
      const values = [title, description];
      if (isSQLite) {
        db.run(q, values, function(err) {
          if (err) return reject(err);
          resolve({ id: this.lastID, title, description });
        });
      } else {
        db.query('INSERT INTO formations (title, description) VALUES ($1, $2) RETURNING *', values, (err, res) => {
          if (err) return reject(err);
          resolve(res.rows[0]);
        });
      }
    });
  },
  findById: (id) => {
    return new Promise((resolve, reject) => {
      if (isSQLite) {
        db.get('SELECT * FROM formations WHERE id = ?', [id], (err, row) => {
          if (err) return reject(err);
          resolve(row);
        });
      } else {
        db.query('SELECT * FROM formations WHERE id = $1', [id], (err, res) => {
          if (err) return reject(err);
          resolve(res.rows[0]);
        });
      }
    });
  },
  all: () => {
    return new Promise((resolve, reject) => {
      if (isSQLite) {
        db.all('SELECT * FROM formations', [], (err, rows) => {
          if (err) return reject(err);
          resolve(rows);
        });
      } else {
        db.query('SELECT * FROM formations', (err, res) => {
          if (err) return reject(err);
          resolve(res.rows);
        });
      }
    });
  },
  addCourse: (formation_id, course_id) => {
    return new Promise((resolve, reject) => {
      const q = 'INSERT INTO formation_courses (formation_id, course_id) VALUES (?, ?)';
      const values = [formation_id, course_id];
      if (isSQLite) {
        db.run(q, values, function(err) {
          if (err) return reject(err);
          resolve({ formation_id, course_id });
        });
      } else {
        db.query('INSERT INTO formation_courses (formation_id, course_id) VALUES ($1, $2) RETURNING *', values, (err, res) => {
          if (err) return reject(err);
          resolve(res.rows[0]);
        });
      }
    });
  }
};

module.exports = Formation; 