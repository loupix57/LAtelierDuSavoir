const express = require('express');
const router = express.Router();
const testController = require('../controllers/testController');
const auth = require('../middlewares/auth');
const { body } = require('express-validator');
const validate = require('../middlewares/validate');

router.post('/', [
  auth,
  body('course_id').isInt().withMessage('L’ID du cours est requis'),
  body('title').notEmpty().withMessage('Le titre est requis'),
  body('questions').isArray({ min: 1 }).withMessage('Au moins une question est requise')
], validate, testController.create);
router.get('/', testController.getAll);
router.get('/:id', testController.getById);

module.exports = router; 