const request = require('supertest');
const app = require('../../src/app');
const { getTestToken } = require('./testUtils');

describe('API Formations', () => {
  it('crée une formation', async () => {
    const token = getTestToken();
    const res = await request(app)
      .post('/api/formations')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'API Formation', description: 'desc' });
    expect([200, 201]).toContain(res.statusCode);
    expect(res.body.title).toBe('API Formation');
  });

  it('récupère la liste des formations', async () => {
    const res = await request(app)
      .get('/api/formations');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
}); 