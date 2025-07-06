const express = require('express');
const router = express.Router();
const userRoutes = require('./userRoutes');
const courseRoutes = require('./courseRoutes');
const formationRoutes = require('./formationRoutes');
const testRoutes = require('./testRoutes');
const paymentRoutes = require('./paymentRoutes');
const themeRoutes = require('./themeRoutes');
const levelRoutes = require('./levelRoutes');
const gradeRoutes = require('./gradeRoutes');
const importRoutes = require('./importRoutes');
const auth = require('../middlewares/auth');
const requireRole = require('../middlewares/requireRole');

// Ici on ajoutera les routes auth, courses, users, payments, tests

router.use('/users', userRoutes);
router.use('/courses', courseRoutes);
router.use('/formations', formationRoutes);
router.use('/tests', testRoutes);
router.use('/payments', paymentRoutes);
router.use('/themes', themeRoutes);
router.use('/levels', levelRoutes);
router.use('/grades', gradeRoutes);
router.use('/import', importRoutes);

router.get('/admin/stats', auth, requireRole('admin'), async (req, res) => {
  // On suppose que seul l'admin (id=1) peut voir les stats
  if (!req.user || req.user.id !== 1) return res.status(403).json({ error: 'Accès refusé' });
  const db = require('../config');
  const env = process.env.NODE_ENV || 'development';
  const isSQLite = env !== 'production';
  function count(table) {
    return new Promise((resolve, reject) => {
      const q = isSQLite ? `SELECT COUNT(*) as count FROM ${table}` : `SELECT COUNT(*) FROM ${table}`;
      if (isSQLite) {
        db.get(q, [], (err, row) => err ? reject(err) : resolve(row.count));
      } else {
        db.query(q, (err, result) => err ? reject(err) : resolve(result.rows[0].count));
      }
    });
  }
  try {
    const [users, courses, formations, payments] = await Promise.all([
      count('users'),
      count('courses'),
      count('formations'),
      count('payments')
    ]);
    res.json({ users, courses, formations, payments });
  } catch (err) {
    res.status(500).json({ error: 'Erreur stats' });
  }
});

// Restriction sur les fichiers statiques (uploads)
router.use('/uploads', require('../middlewares/auth'), requireRole(['admin','auteur']), express.static('uploads'));

module.exports = router; 