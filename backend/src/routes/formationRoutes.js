const express = require('express');
const router = express.Router();
const formationController = require('../controllers/formationController');
const auth = require('../middlewares/auth');

router.post('/', auth, formationController.create);
router.get('/', formationController.getAll);
router.get('/:id', formationController.getById);
router.post('/add-course', auth, formationController.addCourse);

module.exports = router; 