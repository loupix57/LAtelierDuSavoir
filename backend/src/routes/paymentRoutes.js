const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { config } = require('../config');
const stripe = require('stripe')(config.STRIPE_SECRET_KEY);
const auth = require('../middlewares/auth');

router.post('/', auth, paymentController.create);
router.get('/', paymentController.getAll);
router.get('/:id', paymentController.getById);

// Créer une session Stripe Checkout
router.post('/checkout', auth, paymentController.checkout);

// Webhook Stripe pour débloquer le cours après paiement
router.post('/webhook', require('express').raw({ type: 'application/json' }), paymentController.webhook);

module.exports = router; 