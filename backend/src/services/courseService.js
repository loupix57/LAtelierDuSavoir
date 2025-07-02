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
  },
  async updateCourse(id, { title, description, content }) {
    let q, params;
    if (db.config.DATABASE && db.config.DATABASE.client !== 'postgres') {
      q = 'UPDATE courses SET title = ?, description = ?, content = ? WHERE id = ?';
      params = [title, description, content, id];
      return new Promise((resolve, reject) => {
        db.run(q, params, function(err) {
          if (err) return reject(err);
          resolve();
        });
      });
    } else {
      q = 'UPDATE courses SET title = $1, description = $2, content = $3 WHERE id = $4';
      params = [title, description, content, id];
      return new Promise((resolve, reject) => {
        db.query(q, params, (err) => {
          if (err) return reject(err);
          resolve();
        });
      });
    }
  },
  async updateChapter(id, { title, position }) {
    let q, params;
    if (db.config.DATABASE && db.config.DATABASE.client !== 'postgres') {
      q = 'UPDATE chapters SET title = ?, position = ? WHERE id = ?';
      params = [title, position, id];
      return new Promise((resolve, reject) => {
        db.run(q, params, function(err) {
          if (err) return reject(err);
          resolve();
        });
      });
    } else {
      q = 'UPDATE chapters SET title = $1, position = $2 WHERE id = $3';
      params = [title, position, id];
      return new Promise((resolve, reject) => {
        db.query(q, params, (err) => {
          if (err) return reject(err);
          resolve();
        });
      });
    }
  },
  async updateParagraph(id, { content, position }) {
    let q, params;
    if (db.config.DATABASE && db.config.DATABASE.client !== 'postgres') {
      q = 'UPDATE paragraphs SET content = ?, position = ? WHERE id = ?';
      params = [content, position, id];
      return new Promise((resolve, reject) => {
        db.run(q, params, function(err) {
          if (err) return reject(err);
          resolve();
        });
      });
    } else {
      q = 'UPDATE paragraphs SET content = $1, position = $2 WHERE id = $3';
      params = [content, position, id];
      return new Promise((resolve, reject) => {
        db.query(q, params, (err) => {
          if (err) return reject(err);
          resolve();
        });
      });
    }
  },
  async buyCourse(userId, courseId) {
    let query, params;
    if (isSQLite) {
      query = 'INSERT OR IGNORE INTO user_courses (user_id, course_id, progress) VALUES (?, ?, 0)';
      params = [userId, courseId];
      return new Promise((resolve, reject) => {
        db.run(query, params, function(err) {
          if (err) return reject(err);
          resolve();
        });
      });
    } else {
      query = 'INSERT INTO user_courses (user_id, course_id, progress) VALUES ($1, $2, 0) ON CONFLICT DO NOTHING';
      params = [userId, courseId];
      return db.query(query, params);
    }
  }
};

module.exports = courseService; 