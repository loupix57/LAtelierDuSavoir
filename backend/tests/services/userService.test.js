const { sequelize, User } = require('../../src/models');
const userService = require('../../src/services/userService');

describe('userService', () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });
  afterAll(async () => {
    await sequelize.close();
  });

  it('crée un utilisateur et le retrouve par id', async () => {
    const user = await userService.createUser('test@mail.com', 'mdp', 'Test');
    expect(user.email).toBe('test@mail.com');
    const found = await userService.getUserById(user.id);
    expect(found).not.toBeNull();
    expect(found.name).toBe('Test');
  });

  it('refuse de créer un utilisateur avec un email déjà utilisé', async () => {
    await userService.createUser('unique@mail.com', 'mdp', 'Unique');
    await expect(userService.createUser('unique@mail.com', 'mdp', 'Autre')).rejects.toThrow('Email déjà utilisé');
  });
}); 