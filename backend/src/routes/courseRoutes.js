const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const auth = require('../middlewares/auth');
const limitFreeCourses = require('../middlewares/limitFreeCourses');
const requireRole = require('../middlewares/requireRole');
const { body } = require('express-validator');
const validate = require('../middlewares/validate');
const Chapter = require('../models/chapter');
const Paragraph = require('../models/paragraph');

router.post('/', [
  auth,
  body('title').notEmpty().withMessage('Le titre est requis'),
  body('description').notEmpty().withMessage('La description est requise'),
  body('content').notEmpty().withMessage('Le contenu est requis'),
  body('created_by').isInt().withMessage('L\'auteur est requis')
], validate, courseController.create);
router.get('/', courseController.getAll);
router.get('/:id', require('../middlewares/auth'), limitFreeCourses, courseController.getById);
router.post('/:id/buy', auth, courseController.buyCourse);

// Modifier un cours
router.put('/:id', [
  auth,
  requireRole(['admin','auteur']),
  body('title').notEmpty().withMessage('Le titre est requis'),
  body('description').notEmpty().withMessage('La description est requise'),
  body('content').notEmpty().withMessage('Le contenu est requis')
], validate, courseController.updateCourse);

// Modifier un chapitre
router.put('/chapter/:id', auth, requireRole(['admin','auteur']), courseController.updateChapter);

// Modifier un paragraphe
router.put('/paragraph/:id', auth, requireRole(['admin','auteur']), courseController.updateParagraph);

module.exports = router; 