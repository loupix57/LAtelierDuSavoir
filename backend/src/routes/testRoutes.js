const express = require('express');
const router = express.Router();
const testController = require('../controllers/testController');
const auth = require('../middlewares/auth');

router.post('/', auth, testController.create);
router.get('/', testController.getAll);
router.get('/:id', testController.getById);

module.exports = router; 