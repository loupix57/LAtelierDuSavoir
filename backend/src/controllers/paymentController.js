const paymentService = require('../services/paymentService');

const paymentController = {
  async create(req, res) {
    try {
      const { user_id, amount, status } = req.body;
      const payment = await paymentService.createPayment(user_id, amount, status);
      res.status(201).json(payment);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async getById(req, res) {
    try {
      const payment = await paymentService.getPaymentById(req.params.id);
      if (!payment) return res.status(404).json({ error: 'Paiement non trouvé' });
      res.json(payment);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async getAll(req, res) {
    try {
      const { page, limit, search } = req.query;
      const payments = await paymentService.getAllPayments({
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10,
        search: search || ''
      });
      res.json(payments);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

module.exports = paymentController; 