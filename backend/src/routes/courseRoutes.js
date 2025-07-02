const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const auth = require('../middlewares/auth');
const limitFreeCourses = require('../middlewares/limitFreeCourses');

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

module.exports = router; 