const { sequelize, User, Course, Chapter, Paragraph, Formation, FormationCourse, Test } = require('../src/models');
const userSeeds = require('./seeds/userSeeds');
const courseSeeds = require('./seeds/courseSeeds');
const formationSeeds = require('./seeds/formationSeeds');
const testSeeds = require('./seeds/testSeeds');

const runAllSeeds = async () => {
  try {
    console.log('🌱 Début de l\'exécution des seeds...\n');

    // Vérifier la connexion à la base
    await sequelize.authenticate();
    console.log('✅ Connexion à la base de données OK\n');

    // Synchroniser toutes les tables
    console.log('🔄 Synchronisation des tables...');
    await User.sync();
    await Course.sync();
    await Chapter.sync();
    await Paragraph.sync();
    await Formation.sync();
    await FormationCourse.sync();
    await Test.sync();
    console.log('✅ Toutes les tables sont synchronisées\n');

    // Exécuter les seeds dans l'ordre
    console.log('👥 Création des utilisateurs...');
    await userSeeds();
    console.log('');

    console.log('📚 Création des cours...');
    await courseSeeds();
    console.log('');

    console.log('🎓 Création des formations...');
    await formationSeeds();
    console.log('');

    console.log('📝 Création des tests...');
    await testSeeds();
    console.log('');

    console.log('🎉 Tous les seeds ont été exécutés avec succès !');
    console.log('\n📊 Résumé :');
    console.log('- 5 utilisateurs créés (1 admin + 4 utilisateurs)');
    console.log('- 3 cours créés (JavaScript, React, Node.js)');
    console.log('- 3 formations créées (Full Stack, Frontend, Backend)');
    console.log('- 2 tests créés (JavaScript et React)');

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors de l\'exécution des seeds:', error);
    process.exit(1);
  }
};

runAllSeeds(); 