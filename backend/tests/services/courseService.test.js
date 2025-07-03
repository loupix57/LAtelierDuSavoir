const { sequelize, Course, User } = require('../../src/models');
const courseService = require('../../src/services/courseService');

describe('courseService', () => {
  let user;
  beforeAll(async () => {
    await sequelize.sync({ force: true });
    user = await User.create({ email: 'auteur@mail.com', password: 'mdp', name: 'Auteur' });
  });
  afterAll(async () => {
    await sequelize.close();
  });

  it('crée un cours et le retrouve par id', async () => {
    const course = await courseService.createCourse('Titre', 'Desc', 'Contenu', user.id);
    expect(course.title).toBe('Titre');
    const found = await courseService.getCourseById(course.id);
    expect(found).not.toBeNull();
    expect(found.title).toBe('Titre');
  });

  it('récupère tous les cours (pagination)', async () => {
    await courseService.createCourse('Autre', 'Desc', 'Contenu', user.id);
    const { count, rows } = await courseService.getAllCourses({ page: 1, limit: 10 });
    expect(count).toBeGreaterThanOrEqual(2);
    expect(rows.length).toBeGreaterThanOrEqual(2);
  });
}); 