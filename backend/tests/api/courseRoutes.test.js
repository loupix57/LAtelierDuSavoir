const request = require('supertest');
const app = require('../../src/app');
const { getTestToken } = require('./testUtils');

describe('API Courses', () => {
  let token;
  beforeAll(async () => {
    // Inscription d'un user pour créer un cours (à adapter selon ton auth)
    await request(app)
      .post('/api/users/signup')
      .send({ email: 'cours@mail.com', password: 'mdp', name: 'Prof' });
    // Connexion pour récupérer un token si besoin
    // const res = await request(app).post('/api/users/login').send({ email: 'cours@mail.com', password: 'mdp' });
    // token = res.body.token;
  });

  it('crée un cours', async () => {
    const token = getTestToken();
    const res = await request(app)
      .post('/api/courses')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'API Cours', description: 'desc', content: '...', created_by: 1 });
    expect([200, 201]).toContain(res.statusCode);
    expect(res.body.title).toBe('API Cours');
  });

  it('récupère la liste des cours', async () => {
    const res = await request(app)
      .get('/api/courses');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('refuse un cours sans titre', async () => {
    const token = getTestToken();
    const res = await request(app)
      .post('/api/courses')
      .set('Authorization', `Bearer ${token}`)
      .send({ description: 'desc', content: '...' }); // pas de titre
    expect(res.statusCode).toBe(400);
  });

  it('refuse un cours sans auteur', async () => {
    const token = getTestToken();
    const res = await request(app)
      .post('/api/courses')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'API Cours', description: 'desc', content: '...' }); // pas de created_by
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe("L'auteur est requis");
  });
}); 