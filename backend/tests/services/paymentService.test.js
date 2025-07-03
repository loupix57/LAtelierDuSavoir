const { sequelize, Payment } = require('../../src/models');
const paymentService = require('../../src/services/paymentService');

describe('paymentService', () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });
  afterAll(async () => {
    await sequelize.close();
  });

  it('crée un paiement et le retrouve par id', async () => {
    const payment = await paymentService.createPayment(1, 19.99, 'succeeded');
    expect(payment.amount).toBe(19.99);
    const found = await paymentService.getPaymentById(payment.id);
    expect(found).not.toBeNull();
    expect(found.status).toBe('succeeded');
  });

  it('récupère tous les paiements (pagination)', async () => {
    await paymentService.createPayment(2, 9.99, 'pending');
    const { count, rows } = await paymentService.getAllPayments({ page: 1, limit: 10 });
    expect(count).toBeGreaterThanOrEqual(2);
    expect(rows.length).toBeGreaterThanOrEqual(2);
  });
}); 