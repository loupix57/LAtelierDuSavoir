const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const validate = require('../middlewares/validate');
const { isValidEmail, isStrongPassword } = require('../utils/validators');

function userValidator(body) {
  if (!isValidEmail(body.email)) return 'Email invalide';
  if (!isStrongPassword(body.password)) return 'Mot de passe trop faible';
  return true;
}

router.post('/', validate(userValidator), userController.create);
router.get('/', userController.getAll);
router.get('/:id', userController.getById);

module.exports = router; 