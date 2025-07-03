const request = require('supertest');
const app = require('../../src/app');
const { getTestToken } = require('./testUtils');

describe('API Payments', () => {
  it('récupère la liste des paiements', async () => {
    const res = await request(app)
      .get('/api/payments');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
  // Pour tester la création, il faudrait simuler un paiement Stripe (plus complexe)
}); 