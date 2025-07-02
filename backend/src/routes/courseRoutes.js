const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const auth = require('../middlewares/auth');

router.post('/', auth, courseController.create);
router.get('/', courseController.getAll);
router.get('/:id', courseController.getById);

module.exports = router; 