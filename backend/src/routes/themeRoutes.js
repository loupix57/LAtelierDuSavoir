const express = require('express');
const router = express.Router();
const { 
  getAllThemes, 
  getThemeById, 
  createTheme, 
  updateTheme, 
  deleteTheme 
} = require('../controllers/themeController');
const { requireAuth, requireRole } = require('../middlewares/auth');

// Routes publiques
router.get('/', getAllThemes);
router.get('/:id', getThemeById);

// Routes protégées (admin seulement)
router.post('/', requireAuth, requireRole('admin'), createTheme);
router.put('/:id', requireAuth, requireRole('admin'), updateTheme);
router.delete('/:id', requireAuth, requireRole('admin'), deleteTheme);

module.exports = router; 