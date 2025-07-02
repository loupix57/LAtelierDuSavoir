const Payment = require('../models/payment');
const db = require('../config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';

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
  }
};

module.exports = paymentService; 