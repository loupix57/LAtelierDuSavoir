const request = require('supertest');
const app = require('../../src/app');
const { getTestToken } = require('./testUtils');

describe('API Tests', () => {
  let courseId;
  beforeAll(async () => {
    // Crée un cours pour lier le test
    const res = await request(app)
      .post('/api/courses')
      .send({ title: 'Cours pour test', description: 'desc', content: '...' });
    courseId = res.body.id;
  });

  it('crée un test', async () => {
    const token = getTestToken();
    const res = await request(app)
      .post('/api/tests')
      .set('Authorization', `Bearer ${token}`)
      .send({
        course_id: 1,
        title: 'API Test',
        questions: [
          { question: 'Q1', answers: ['A', 'B'], correct: 0 }
        ]
      });
    expect([200, 201]).toContain(res.statusCode);
    expect(res.body.title).toBe('API Test');
  });

  it('récupère la liste des tests', async () => {
    const res = await request(app)
      .get('/api/tests');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('refuse la création de test sans token', async () => {
    const res = await request(app)
      .post('/api/tests')
      .send({ course_id: 1, title: 'API Test', questions: '[]' });
    expect(res.statusCode).toBe(401);
  });

  it('refuse un test sans titre', async () => {
    const token = getTestToken();
    const res = await request(app)
      .post('/api/tests')
      .set('Authorization', `Bearer ${token}`)
      .send({
        course_id: 1,
        questions: [{ question: 'Q1', answers: ['A', 'B'], correct: 0 }]
      });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('Le titre est requis');
  });
}); 