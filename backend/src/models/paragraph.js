const db = require('../config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';

const Paragraph = {
  create: (chapter_id, content, position = 0) => {
    return new Promise((resolve, reject) => {
      const q = isSQLite
        ? 'INSERT INTO paragraphs (chapter_id, content, position) VALUES (?, ?, ?)' 
        : 'INSERT INTO paragraphs (chapter_id, content, position) VALUES ($1, $2, $3) RETURNING *';
      const values = [chapter_id, content, position];
      if (isSQLite) {
        db.run(q, values, function(err) {
          if (err) return reject(err);
          resolve({ id: this.lastID, chapter_id, content, position });
        });
      } else {
        db.query(q, values, (err, res) => {
          if (err) return reject(err);
          resolve(res.rows[0]);
        });
      }
    });
  },
  findByChapter: (chapter_id) => {
    return new Promise((resolve, reject) => {
      const q = isSQLite
        ? 'SELECT * FROM paragraphs WHERE chapter_id = ? ORDER BY position ASC, id ASC'
        : 'SELECT * FROM paragraphs WHERE chapter_id = $1 ORDER BY position ASC, id ASC';
      const values = [chapter_id];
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

module.exports = Paragraph; 