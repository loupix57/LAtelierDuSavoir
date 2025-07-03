const { sequelize, Formation } = require('../../src/models');
const formationService = require('../../src/services/formationService');

describe('formationService', () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });
  afterAll(async () => {
    await sequelize.close();
  });

  it('crée une formation et la retrouve par id', async () => {
    const formation = await formationService.createFormation('Titre formation', 'Desc');
    expect(formation.title).toBe('Titre formation');
    const found = await formationService.getFormationById(formation.id);
    expect(found).not.toBeNull();
    expect(found.title).toBe('Titre formation');
  });

  it('récupère toutes les formations (pagination)', async () => {
    await formationService.createFormation('Autre formation', 'Desc');
    const { count, rows } = await formationService.getAllFormations({ page: 1, limit: 10 });
    expect(count).toBeGreaterThanOrEqual(2);
    expect(rows.length).toBeGreaterThanOrEqual(2);
  });
}); 