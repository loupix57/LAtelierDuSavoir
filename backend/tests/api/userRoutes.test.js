const request = require('supertest');
const app = require('../../src/app');
const { getTestToken } = require('./testUtils');

describe('API Users', () => {
  it('inscrit un nouvel utilisateur', async () => {
    const email = `api${Date.now()}@mail.com`;
    const res = await request(app)
      .post('/api/users')
      .send({ email, password: 'mdp1234A!', name: 'API' });
    expect([200, 201]).toContain(res.statusCode);
    expect(res.body.email).toBe(email);
  });

  it('refuse un email déjà utilisé', async () => {
    await request(app)
      .post('/api/users')
      .send({ email: 'api2@mail.com', password: 'mdp1234', name: 'API2' });
    const res = await request(app)
      .post('/api/users')
      .send({ email: 'api2@mail.com', password: 'mdp1234', name: 'API2' });
    expect([400, 409]).toContain(res.statusCode);
  });
}); 