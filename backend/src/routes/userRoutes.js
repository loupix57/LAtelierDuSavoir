const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const validate = require('../middlewares/validate');
const { isValidEmail, isStrongPassword } = require('../utils/validators');
const auth = require('../middlewares/auth');

function userValidator(body) {
  if (!isValidEmail(body.email)) return 'Email invalide';
  if (!isStrongPassword(body.password)) return 'Mot de passe trop faible';
  return true;
}

router.post('/', validate(userValidator), userController.create);
router.get('/', userController.getAll);
router.get('/:id', userController.getById);
router.get('/me', auth, async (req, res) => {
  // On suppose que req.user contient l'id de l'utilisateur (décodé par le middleware auth)
  try {
    const user = await require('../models/user').findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User non trouvé' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router; 