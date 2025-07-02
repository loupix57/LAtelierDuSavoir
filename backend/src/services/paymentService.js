const Payment = require('../models/payment');
const db = require('../config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';
const { config } = require('../config');
const stripe = require('stripe')(config.STRIPE_SECRET_KEY);

const paymentService = {
  async createPayment(user_id, amount, status) {
    return Payment.create(user_id, amount, status);
  },
  async getPaymentById(id) {
    return Payment.findById(id);
  },
  async getAllPayments({ page = 1, limit = 10, search = '' } = {}) {
    const offset = (page - 1) * limit;
    let query, params;
    if (search) {
      if (isSQLite) {
        query = 'SELECT * FROM payments WHERE status LIKE ? LIMIT ? OFFSET ?';
        params = [`%${search}%`, limit, offset];
      } else {
        query = 'SELECT * FROM payments WHERE status ILIKE $1 LIMIT $2 OFFSET $3';
        params = [`%${search}%`, limit, offset];
      }
    } else {
      if (isSQLite) {
        query = 'SELECT * FROM payments LIMIT ? OFFSET ?';
        params = [limit, offset];
      } else {
        query = 'SELECT * FROM payments LIMIT $1 OFFSET $2';
        params = [limit, offset];
      }
    }
    return new Promise((resolve, reject) => {
      if (isSQLite) {
        db.all(query, params, (err, rows) => {
          if (err) return reject(err);
          resolve(rows);
        });
      } else {
        db.query(query, params, (err, res) => {
          if (err) return reject(err);
          resolve(res.rows);
        });
      }
    });
  },
  async createStripeCheckoutSession(user, { courseId, courseTitle, price }) {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: courseTitle,
            },
            unit_amount: Math.round((price || config.COURSE_PRICE) * 100),
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${config.FRONTEND_URL}/course/${courseId}?success=1`,
      cancel_url: `${config.FRONTEND_URL}/course/${courseId}?canceled=1`,
      metadata: {
        userId: user.id,
        courseId,
      },
    });
    return session.url;
  },
  async handleStripeWebhook(req, res) {
    let event;
    try {
      const sig = req.headers['stripe-signature'];
      event = stripe.webhooks.constructEvent(req.body, sig, config.STRIPE_WEBHOOK_SECRET);
    } catch (err) {
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      const userId = session.metadata.userId;
      const courseId = session.metadata.courseId;
      // Débloquer le cours pour l'utilisateur
      let query, params;
      if (isSQLite) {
        query = 'INSERT OR IGNORE INTO user_courses (user_id, course_id, progress) VALUES (?, ?, 0)';
        params = [userId, courseId];
        await new Promise((resolve, reject) => {
          db.run(query, params, function(err) {
            if (err) return reject(err);
            resolve();
          });
        });
      } else {
        query = 'INSERT INTO user_courses (user_id, course_id, progress) VALUES ($1, $2, 0) ON CONFLICT DO NOTHING';
        params = [userId, courseId];
        await db.query(query, params);
      }
    }
    res.json({ received: true });
  }
};

module.exports = paymentService; 