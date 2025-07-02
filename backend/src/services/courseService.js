const Course = require('../models/course');
const db = require('../config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';

const courseService = {
  async createCourse(title, description, content, created_by) {
    // Ici tu pourrais ajouter des vérifs, etc.
    return Course.create(title, description, content, created_by);
  },
  async getCourseById(id) {
    return Course.findById(id);
  },
  async getAllCourses({ page = 1, limit = 10, search = '' } = {}) {
    const offset = (page - 1) * limit;
    let query, params;
    if (search) {
      if (isSQLite) {
        query = 'SELECT * FROM courses WHERE title LIKE ? OR description LIKE ? LIMIT ? OFFSET ?';
        params = [`%${search}%`, `%${search}%`, limit, offset];
      } else {
        query = 'SELECT * FROM courses WHERE title ILIKE $1 OR description ILIKE $2 LIMIT $3 OFFSET $4';
        params = [`%${search}%`, `%${search}%`, limit, offset];
      }
    } else {
      if (isSQLite) {
        query = 'SELECT * FROM courses LIMIT ? OFFSET ?';
        params = [limit, offset];
      } else {
        query = 'SELECT * FROM courses LIMIT $1 OFFSET $2';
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
  }
};

module.exports = courseService; 