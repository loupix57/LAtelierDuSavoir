const { sequelize, Test, Course, User } = require('../../src/models');
const testService = require('../../src/services/testService');

describe('testService', () => {
  let course;
  beforeAll(async () => {
    await sequelize.sync({ force: true });
    const user = await User.create({ email: 'test@test.com', password: 'mdp', name: 'Auteur' });
    course = await Course.create({ title: 'Cours test', description: 'desc', content: '...', created_by: user.id });
  });
  afterAll(async () => {
    await sequelize.close();
  });

  it('crée un test et le retrouve par id', async () => {
    const test = await testService.createTest(course.id, 'Test 1', '[]');
    expect(test.title).toBe('Test 1');
    const found = await testService.getTestById(test.id);
    expect(found).not.toBeNull();
    expect(found.title).toBe('Test 1');
  });

  it('récupère tous les tests (pagination)', async () => {
    await testService.createTest(course.id, 'Test 2', '[]');
    const { count, rows } = await testService.getAllTests({ page: 1, limit: 10 });
    expect(count).toBeGreaterThanOrEqual(2);
    expect(rows.length).toBeGreaterThanOrEqual(2);
  });
}); 