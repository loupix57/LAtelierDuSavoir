const { User } = require('../../src/models');
const bcrypt = require('bcrypt');

const userSeeds = async () => {
  try {
    // Supprimer les utilisateurs existants
    await User.destroy({ where: {} });
    
    // Créer un admin
    const adminPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      name: 'Admin',
      email: 'admin@latelierdusavoir.com',
      password: adminPassword,
      role: 'admin'
    });

    // Créer des utilisateurs normaux
    const userPassword = await bcrypt.hash('user123', 10);
    const users = [
      {
        name: 'Marie Dupont',
        email: 'marie@example.com',
        password: userPassword,
        role: 'user'
      },
      {
        name: 'Jean Martin',
        email: 'jean@example.com',
        password: userPassword,
        role: 'user'
      },
      {
        name: 'Sophie Bernard',
        email: 'sophie@example.com',
        password: userPassword,
        role: 'user'
      },
      {
        name: 'Pierre Durand',
        email: 'pierre@example.com',
        password: userPassword,
        role: 'user'
      }
    ];

    for (const user of users) {
      await User.create(user);
    }

    console.log('✅ Seeds utilisateurs créés avec succès !');
  } catch (error) {
    console.error('❌ Erreur lors de la création des seeds utilisateurs:', error);
  }
};

module.exports = userSeeds; 