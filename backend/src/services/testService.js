const Test = require('../models/test');
const db = require('../config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';

const testService = {
  async createTest(course_id, title, questions) {
    return Test.create(course_id, title, questions);
  },
  async getTestById(id) {
    return Test.findById(id);
  },
  async getAllTests({ page = 1, limit = 10, search = '' } = {}) {
    const offset = (page - 1) * limit;
    let query, params;
    if (search) {
      if (isSQLite) {
        query = 'SELECT * FROM tests WHERE title LIKE ? LIMIT ? OFFSET ?';
        params = [`%${search}%`, limit, offset];
      } else {
        query = 'SELECT * FROM tests WHERE title ILIKE $1 LIMIT $2 OFFSET $3';
        params = [`%${search}%`, limit, offset];
      }
    } else {
      if (isSQLite) {
        query = 'SELECT * FROM tests LIMIT ? OFFSET ?';
        params = [limit, offset];
      } else {
        query = 'SELECT * FROM tests LIMIT $1 OFFSET $2';
        params = [limit, offset];
      }
    }
    return new Promise((resolve, reject) => {
      if (isSQLite) {
        db.all(query, params, (err, rows) => {
          if (err) return reject(err);
          resolve(rows);
        });
      } else {
        db.query(query, params, (err, res) => {
          if (err) return reject(err);
          resolve(res.rows);
        });
      }
    });
  },
  async updateTest(id, { title, questions }) {
    let q, params;
    if (db.config.DATABASE && db.config.DATABASE.client !== 'postgres') {
      q = 'UPDATE tests SET title = ?, questions = ? WHERE id = ?';
      params = [title, JSON.stringify(questions), id];
      return new Promise((resolve, reject) => {
        db.run(q, params, function(err) {
          if (err) return reject(err);
          resolve();
        });
      });
    } else {
      q = 'UPDATE tests SET title = $1, questions = $2 WHERE id = $3';
      params = [title, JSON.stringify(questions), id];
      return new Promise((resolve, reject) => {
        db.query(q, params, (err) => {
          if (err) return reject(err);
          resolve();
        });
      });
    }
  }
};

module.exports = testService; 