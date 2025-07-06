const { Theme } = require('../../src/models');

const themes = [
  {
    name: 'Mathématiques',
    description: 'Cours de mathématiques, algèbre, géométrie, arithmétique',
    color: '#E53E3E',
    icon: 'calculator'
  },
  {
    name: 'Français',
    description: 'Grammaire, conjugaison, orthographe, littérature',
    color: '#3182CE',
    icon: 'book'
  },
  {
    name: 'Histoire',
    description: 'Histoire de France, histoire mondiale, géographie',
    color: '#805AD5',
    icon: 'time'
  },
  {
    name: 'Sciences',
    description: 'Physique, chimie, biologie, sciences de la vie',
    color: '#38A169',
    icon: 'flask'
  },
  {
    name: 'Langues',
    description: 'Anglais, espagnol, allemand, langues étrangères',
    color: '#D69E2E',
    icon: 'globe'
  },
  {
    name: 'Informatique',
    description: 'Programmation, bureautique, technologies numériques',
    color: '#319795',
    icon: 'computer'
  },
  {
    name: 'Arts',
    description: 'Arts plastiques, musique, théâtre, expression artistique',
    color: '#DD6B20',
    icon: 'palette'
  },
  {
    name: 'Sport',
    description: 'Éducation physique, activités sportives, bien-être',
    color: '#2F855A',
    icon: 'fitness'
  }
];

async function seedThemes() {
  try {
    console.log('🌱 Seeding themes...');
    
    for (const theme of themes) {
      await Theme.findOrCreate({
        where: { name: theme.name },
        defaults: theme
      });
    }
    
    console.log('✅ Themes seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding themes:', error);
  }
}

module.exports = { seedThemes, themes }; 