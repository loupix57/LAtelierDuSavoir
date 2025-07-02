const db = require('../config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';

const UserCourse = {
  add: (user_id, course_id, progress = 0) => {
    return new Promise((resolve, reject) => {
      const q = 'INSERT INTO user_courses (user_id, course_id, progress) VALUES (?, ?, ?)';
      const values = [user_id, course_id, progress];
      if (isSQLite) {
        db.run(q, values, function(err) {
          if (err) return reject(err);
          resolve({ user_id, course_id, progress });
        });
      } else {
        db.query('INSERT INTO user_courses (user_id, course_id, progress) VALUES ($1, $2, $3) RETURNING *', values, (err, res) => {
          if (err) return reject(err);
          resolve(res.rows[0]);
        });
      }
    });
  },
  updateProgress: (user_id, course_id, progress) => {
    return new Promise((resolve, reject) => {
      const q = 'UPDATE user_courses SET progress = ? WHERE user_id = ? AND course_id = ?';
      const values = [progress, user_id, course_id];
      if (isSQLite) {
        db.run(q, values, function(err) {
          if (err) return reject(err);
          resolve();
        });
      } else {
        db.query('UPDATE user_courses SET progress = $1 WHERE user_id = $2 AND course_id = $3', [progress, user_id, course_id], (err) => {
          if (err) return reject(err);
          resolve();
        });
      }
    });
  },
  all: () => {
    return new Promise((resolve, reject) => {
      if (isSQLite) {
        db.all('SELECT * FROM user_courses', [], (err, rows) => {
          if (err) return reject(err);
          resolve(rows);
        });
      } else {
        db.query('SELECT * FROM user_courses', (err, res) => {
          if (err) return reject(err);
          resolve(res.rows);
        });
      }
    });
  }
};

module.exports = UserCourse; 