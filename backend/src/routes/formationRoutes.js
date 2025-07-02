const express = require('express');
const router = express.Router();
const formationController = require('../controllers/formationController');
const auth = require('../middlewares/auth');
const { body } = require('express-validator');
const validate = require('../middlewares/validate');

router.post('/', [
  auth,
  body('title').notEmpty().withMessage('Le titre est requis'),
  body('description').notEmpty().withMessage('La description est requise')
], validate, formationController.create);
router.get('/', formationController.getAll);
router.get('/:id', formationController.getById);
router.post('/add-course', auth, formationController.addCourse);
router.put('/:id', [
  auth,
  body('title').notEmpty().withMessage('Le titre est requis'),
  body('description').notEmpty().withMessage('La description est requise')
], validate, formationController.update);

module.exports = router; 