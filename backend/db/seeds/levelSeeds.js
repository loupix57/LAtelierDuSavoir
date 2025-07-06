const { Level } = require('../../src/models');

const levels = [
  {
    name: 'Débutant',
    description: 'Niveau débutant, accessible à tous',
    order: 1,
    color: '#38A169'
  },
  {
    name: 'Intermédiaire',
    description: 'Niveau intermédiaire, connaissances de base requises',
    order: 2,
    color: '#D69E2E'
  },
  {
    name: 'Avancé',
    description: 'Niveau avancé, bonnes connaissances requises',
    order: 3,
    color: '#E53E3E'
  },
  {
    name: 'Expert',
    description: 'Niveau expert, maîtrise approfondie du sujet',
    order: 4,
    color: '#805AD5'
  }
];

async function seedLevels() {
  try {
    console.log('🌱 Seeding levels...');
    
    for (const level of levels) {
      await Level.findOrCreate({
        where: { name: level.name },
        defaults: level
      });
    }
    
    console.log('✅ Levels seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding levels:', error);
  }
}

module.exports = { seedLevels, levels }; 