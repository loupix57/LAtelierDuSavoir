const Formation = require('../models/formation');
const db = require('../config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';

const formationService = {
  async createFormation(title, description) {
    return Formation.create(title, description);
  },
  async getFormationById(id) {
    return Formation.findById(id);
  },
  async getAllFormations({ page = 1, limit = 10, search = '' } = {}) {
    const offset = (page - 1) * limit;
    let query, params;
    if (search) {
      if (isSQLite) {
        query = 'SELECT * FROM formations WHERE title LIKE ? OR description LIKE ? LIMIT ? OFFSET ?';
        params = [`%${search}%`, `%${search}%`, limit, offset];
      } else {
        query = 'SELECT * FROM formations WHERE title ILIKE $1 OR description ILIKE $2 LIMIT $3 OFFSET $4';
        params = [`%${search}%`, `%${search}%`, limit, offset];
      }
    } else {
      if (isSQLite) {
        query = 'SELECT * FROM formations LIMIT ? OFFSET ?';
        params = [limit, offset];
      } else {
        query = 'SELECT * FROM formations LIMIT $1 OFFSET $2';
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
  async addCourseToFormation(formation_id, course_id) {
    return Formation.addCourse(formation_id, course_id);
  }
};

module.exports = formationService; 