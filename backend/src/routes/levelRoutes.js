const express = require('express');
const router = express.Router();
const { 
  getAllLevels, 
  getLevelById, 
  createLevel, 
  updateLevel, 
  deleteLevel 
} = require('../controllers/levelController');
const { requireAuth, requireRole } = require('../middlewares/auth');

// Routes publiques
router.get('/', getAllLevels);
router.get('/:id', getLevelById);

// Routes protégées (admin seulement)
router.post('/', requireAuth, requireRole('admin'), createLevel);
router.put('/:id', requireAuth, requireRole('admin'), updateLevel);
router.delete('/:id', requireAuth, requireRole('admin'), deleteLevel);

module.exports = router; 