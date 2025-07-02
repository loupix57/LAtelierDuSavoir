const { Payment, User, Course } = require('../models');
const { Op } = require('sequelize');
const { config } = require('../config');
const stripe = require('stripe')(config.STRIPE_SECRET_KEY);

const paymentService = {
  async createPayment(user_id, amount, status) {
    return Payment.create({ user_id, amount, status });
  },
  async getPaymentById(id) {
    return Payment.findByPk(id);
  },
  async getAllPayments({ page = 1, limit = 10, search = '' } = {}) {
    const where = search
      ? { status: { [Op.like]: `%${search}%` } }
      : {};
    return Payment.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit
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
      // Débloquer le cours pour l'utilisateur (à adapter selon ton modèle UserCourse en Sequelize)
      // Exemple :
      // await UserCourse.create({ user_id: userId, course_id: courseId, progress: 0 });
    }
    res.json({ received: true });
  }
};

module.exports = paymentService; 