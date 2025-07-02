const db = require('../config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';

const Payment = {
  create: (user_id, amount, status) => {
    return new Promise((resolve, reject) => {
      const q = 'INSERT INTO payments (user_id, amount, status) VALUES (?, ?, ?)';
      const values = [user_id, amount, status];
      if (isSQLite) {
        db.run(q, values, function(err) {
          if (err) return reject(err);
          resolve({ id: this.lastID, user_id, amount, status });
        });
      } else {
        db.query('INSERT INTO payments (user_id, amount, status) VALUES ($1, $2, $3) RETURNING *', values, (err, res) => {
          if (err) return reject(err);
          resolve(res.rows[0]);
        });
      }
    });
  },
  findById: (id) => {
    return new Promise((resolve, reject) => {
      if (isSQLite) {
        db.get('SELECT * FROM payments WHERE id = ?', [id], (err, row) => {
          if (err) return reject(err);
          resolve(row);
        });
      } else {
        db.query('SELECT * FROM payments WHERE id = $1', [id], (err, res) => {
          if (err) return reject(err);
          resolve(res.rows[0]);
        });
      }
    });
  },
  all: () => {
    return new Promise((resolve, reject) => {
      if (isSQLite) {
        db.all('SELECT * FROM payments', [], (err, rows) => {
          if (err) return reject(err);
          resolve(rows);
        });
      } else {
        db.query('SELECT * FROM payments', (err, res) => {
          if (err) return reject(err);
          resolve(res.rows);
        });
      }
    });
  }
};

module.exports = Payment; 