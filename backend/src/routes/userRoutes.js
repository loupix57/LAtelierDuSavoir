const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { body } = require('express-validator');
const auth = require('../middlewares/auth');

router.post('/', [
  body('email').isEmail().withMessage('Email invalide'),
  body('password').isStrongPassword({ minLength: 6 }).withMessage('Mot de passe trop faible'),
  body('name').notEmpty().withMessage('Le nom est requis')
], (req, res, next) => {
  const { validationResult } = require('express-validator');
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }
  next();
}, userController.create);

router.get('/', userController.getAll);
router.get('/:id', userController.getById);
router.get('/me', auth, userController.getMe);

module.exports = router; 