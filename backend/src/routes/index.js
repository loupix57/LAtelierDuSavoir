const express = require('express');
const router = express.Router();
const userRoutes = require('./userRoutes');

// Ici on ajoutera les routes auth, courses, users, payments, tests

router.use('/users', userRoutes);

module.exports = router; 