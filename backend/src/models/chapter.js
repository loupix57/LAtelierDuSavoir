const db = require('../config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';

const Chapter = {
  create: (course_id, title, position = 0) => {
    return new Promise((resolve, reject) => {
      const q = isSQLite
        ? 'INSERT INTO chapters (course_id, title, position) VALUES (?, ?, ?)' 
        : 'INSERT INTO chapters (course_id, title, position) VALUES ($1, $2, $3) RETURNING *';
      const values = [course_id, title, position];
      if (isSQLite) {
        db.run(q, values, function(err) {
          if (err) return reject(err);
          resolve({ id: this.lastID, course_id, title, position });
        });
      } else {
        db.query(q, values, (err, res) => {
          if (err) return reject(err);
          resolve(res.rows[0]);
        });
      }
    });
  },
  findByCourse: (course_id) => {
    return new Promise((resolve, reject) => {
      const q = isSQLite
        ? 'SELECT * FROM chapters WHERE course_id = ? ORDER BY position ASC, id ASC'
        : 'SELECT * FROM chapters WHERE course_id = $1 ORDER BY position ASC, id ASC';
      const values = [course_id];
      if (isSQLite) {
        db.all(q, values, (err, rows) => {
          if (err) return reject(err);
          resolve(rows);
        });
      } else {
        db.query(q, values, (err, res) => {
          if (err) return reject(err);
          resolve(res.rows);
        });
      }
    });
  }
};

module.exports = Chapter; 