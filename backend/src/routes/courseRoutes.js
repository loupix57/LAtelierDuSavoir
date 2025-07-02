const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const auth = require('../middlewares/auth');
const limitFreeCourses = require('../middlewares/limitFreeCourses');
const requireRole = require('../middlewares/requireRole');
const Chapter = require('../models/chapter');
const Paragraph = require('../models/paragraph');

router.post('/', auth, courseController.create);
router.get('/', courseController.getAll);
router.get('/:id', require('../middlewares/auth'), limitFreeCourses, courseController.getById);
router.post('/:id/buy', require('../middlewares/auth'), async (req, res) => {
  const userId = req.user.id;
  const courseId = req.params.id;
  const db = require('../config');
  const env = process.env.NODE_ENV || 'development';
  const isSQLite = env !== 'production';

  // On simule l'achat (pas de paiement réel pour l'instant)
  let query, params;
  if (isSQLite) {
    query = 'INSERT OR IGNORE INTO user_courses (user_id, course_id, progress) VALUES (?, ?, 0)';
    params = [userId, courseId];
  } else {
    query = 'INSERT INTO user_courses (user_id, course_id, progress) VALUES ($1, $2, 0) ON CONFLICT DO NOTHING';
    params = [userId, courseId];
  }
  try {
    if (isSQLite) {
      await new Promise((resolve, reject) => {
        db.run(query, params, function(err) {
          if (err) return reject(err);
          resolve();
        });
      });
    } else {
      await db.query(query, params);
    }
    res.json({ success: true, message: 'Cours débloqué !' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de l\'achat du cours' });
  }
});

// Modifier un cours
router.put('/:id', require('../middlewares/auth'), requireRole(['admin','auteur']), async (req, res) => {
  const db = require('../config');
  const { title, description, content } = req.body;
  const id = req.params.id;
  let q, params;
  if (db.config.DATABASE.client !== 'postgres') {
    q = 'UPDATE courses SET title = ?, description = ?, content = ? WHERE id = ?';
    params = [title, description, content, id];
    db.run(q, params, function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    });
  } else {
    q = 'UPDATE courses SET title = $1, description = $2, content = $3 WHERE id = $4';
    params = [title, description, content, id];
    db.query(q, params, (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    });
  }
});

// Modifier un chapitre
router.put('/chapter/:id', require('../middlewares/auth'), requireRole(['admin','auteur']), async (req, res) => {
  const db = require('../config');
  const { title, position } = req.body;
  const id = req.params.id;
  let q, params;
  if (db.config.DATABASE.client !== 'postgres') {
    q = 'UPDATE chapters SET title = ?, position = ? WHERE id = ?';
    params = [title, position, id];
    db.run(q, params, function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    });
  } else {
    q = 'UPDATE chapters SET title = $1, position = $2 WHERE id = $3';
    params = [title, position, id];
    db.query(q, params, (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    });
  }
});

// Modifier un paragraphe
router.put('/paragraph/:id', require('../middlewares/auth'), requireRole(['admin','auteur']), async (req, res) => {
  const db = require('../config');
  const { content, position } = req.body;
  const id = req.params.id;
  let q, params;
  if (db.config.DATABASE.client !== 'postgres') {
    q = 'UPDATE paragraphs SET content = ?, position = ? WHERE id = ?';
    params = [content, position, id];
    db.run(q, params, function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    });
  } else {
    q = 'UPDATE paragraphs SET content = $1, position = $2 WHERE id = $3';
    params = [content, position, id];
    db.query(q, params, (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    });
  }
});

module.exports = router; 