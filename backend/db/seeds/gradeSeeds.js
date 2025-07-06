const { Grade } = require('../../src/models');

const grades = [
  // Primaire
  {
    name: 'CP',
    description: 'Cours Préparatoire',
    order: 1,
    cycle: 'primaire',
    color: '#E53E3E'
  },
  {
    name: 'CE1',
    description: 'Cours Élémentaire 1',
    order: 2,
    cycle: 'primaire',
    color: '#DD6B20'
  },
  {
    name: 'CE2',
    description: 'Cours Élémentaire 2',
    order: 3,
    cycle: 'primaire',
    color: '#D69E2E'
  },
  {
    name: 'CM1',
    description: 'Cours Moyen 1',
    order: 4,
    cycle: 'primaire',
    color: '#38A169'
  },
  {
    name: 'CM2',
    description: 'Cours Moyen 2',
    order: 5,
    cycle: 'primaire',
    color: '#319795'
  },
  // Collège
  {
    name: '6ème',
    description: 'Sixième',
    order: 6,
    cycle: 'collège',
    color: '#3182CE'
  },
  {
    name: '5ème',
    description: 'Cinquième',
    order: 7,
    cycle: 'collège',
    color: '#805AD5'
  },
  {
    name: '4ème',
    description: 'Quatrième',
    order: 8,
    cycle: 'collège',
    color: '#D53F8C'
  },
  {
    name: '3ème',
    description: 'Troisième',
    order: 9,
    cycle: 'collège',
    color: '#E53E3E'
  },
  // Lycée
  {
    name: '2nde',
    description: 'Seconde',
    order: 10,
    cycle: 'lycée',
    color: '#DD6B20'
  },
  {
    name: '1ère',
    description: 'Première',
    order: 11,
    cycle: 'lycée',
    color: '#D69E2E'
  },
  {
    name: 'Terminale',
    description: 'Terminale',
    order: 12,
    cycle: 'lycée',
    color: '#38A169'
  },
  // Supérieur
  {
    name: 'Supérieur',
    description: 'Études supérieures',
    order: 13,
    cycle: 'supérieur',
    color: '#319795'
  }
];

async function seedGrades() {
  try {
    console.log('🌱 Seeding grades...');
    
    for (const grade of grades) {
      await Grade.findOrCreate({
        where: { name: grade.name },
        defaults: grade
      });
    }
    
    console.log('✅ Grades seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding grades:', error);
  }
}

module.exports = { seedGrades, grades }; 