const db = require('../config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';

const FormationCourse = {
  add: (formation_id, course_id) => {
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
  },
  remove: (formation_id, course_id) => {
    return new Promise((resolve, reject) => {
      const q = 'DELETE FROM formation_courses WHERE formation_id = ? AND course_id = ?';
      const values = [formation_id, course_id];
      if (isSQLite) {
        db.run(q, values, function(err) {
          if (err) return reject(err);
          resolve();
        });
      } else {
        db.query('DELETE FROM formation_courses WHERE formation_id = $1 AND course_id = $2', values, (err) => {
          if (err) return reject(err);
          resolve();
        });
      }
    });
  },
  all: () => {
    return new Promise((resolve, reject) => {
      if (isSQLite) {
        db.all('SELECT * FROM formation_courses', [], (err, rows) => {
          if (err) return reject(err);
          resolve(rows);
        });
      } else {
        db.query('SELECT * FROM formation_courses', (err, res) => {
          if (err) return reject(err);
          resolve(res.rows);
        });
      }
    });
  }
};

module.exports = FormationCourse; 