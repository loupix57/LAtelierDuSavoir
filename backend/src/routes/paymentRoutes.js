const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || 'sk_test_...');
const auth = require('../middlewares/auth');

router.post('/', paymentController.create);
router.get('/', paymentController.getAll);
router.get('/:id', paymentController.getById);

// Créer une session Stripe Checkout
router.post('/checkout', auth, async (req, res) => {
  const { courseId, courseTitle, price } = req.body;
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: courseTitle,
            },
            unit_amount: Math.round(price * 100),
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/course/${courseId}?success=1`,
      cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/course/${courseId}?canceled=1`,
      metadata: {
        userId: req.user.id,
        courseId,
      },
    });
    res.json({ url: session.url });
  } catch (err) {
    res.status(500).json({ error: 'Erreur Stripe' });
  }
});

// Webhook Stripe pour débloquer le cours après paiement
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || 'sk_test_...');
  let event;
  try {
    const sig = req.headers['stripe-signature'];
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET || 'whsec_...');
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const userId = session.metadata.userId;
    const courseId = session.metadata.courseId;
    // Débloquer le cours pour l'utilisateur
    const db = require('../config');
    const env = process.env.NODE_ENV || 'development';
    const isSQLite = env !== 'production';
    let query, params;
    if (isSQLite) {
      query = 'INSERT OR IGNORE INTO user_courses (user_id, course_id, progress) VALUES (?, ?, 0)';
      params = [userId, courseId];
    } else {
      query = 'INSERT INTO user_courses (user_id, course_id, progress) VALUES ($1, $2, 0) ON CONFLICT DO NOTHING';
      params = [userId, courseId];
    }
    try {
      if (isSQLite) {
        await new Promise((resolve, reject) => {
          db.run(query, params, function(err) {
            if (err) return reject(err);
            resolve();
          });
        });
      } else {
        await db.query(query, params);
      }
    } catch (err) {
      // Log l'erreur mais répond OK à Stripe
    }
  }
  res.json({ received: true });
});

module.exports = router; 