const express = require('express');
const router = express.Router();
const { 
  getAllGrades, 
  getGradesByCycle, 
  getGradeById, 
  createGrade, 
  updateGrade, 
  deleteGrade 
} = require('../controllers/gradeController');
const { requireAuth, requireRole } = require('../middlewares/auth');

// Routes publiques
router.get('/', getAllGrades);
router.get('/cycle/:cycle', getGradesByCycle);
router.get('/:id', getGradeById);

// Routes protégées (admin seulement)
router.post('/', requireAuth, requireRole('admin'), createGrade);
router.put('/:id', requireAuth, requireRole('admin'), updateGrade);
router.delete('/:id', requireAuth, requireRole('admin'), deleteGrade);

module.exports = router; 