const { sequelize, User, Course, Chapter, Paragraph, Formation, FormationCourse, Test, UserCourse, Theme, Level, Grade } = require('../src/models');
const userSeeds = require('./seeds/userSeeds');
const courseSeeds = require('./seeds/courseSeeds');
const formationSeeds = require('./seeds/formationSeeds');
const testSeeds = require('./seeds/testSeeds');
const userCourseSeeds = require('./seeds/userCourseSeeds');
const { seedThemes } = require('./seeds/themeSeeds');
const { seedLevels } = require('./seeds/levelSeeds');
const { seedGrades } = require('./seeds/gradeSeeds');

const runAllSeeds = async () => {
  try {
    console.log('🌱 Début de l\'exécution des seeds...\n');

    // Vérifier la connexion à la base
    await sequelize.authenticate();
    console.log('✅ Connexion à la base de données OK\n');

    // Supprimer les tables dans l'ordre (enfants avant parents)
    console.log('🧹 Suppression des tables existantes...');
    await UserCourse.destroy({ where: {}, force: true });
    await FormationCourse.destroy({ where: {}, force: true });
    await Test.destroy({ where: {}, force: true });
    await Paragraph.destroy({ where: {}, force: true });
    await Chapter.destroy({ where: {}, force: true });
    await Course.destroy({ where: {}, force: true });
    await Formation.destroy({ where: {}, force: true });
    await User.destroy({ where: {}, force: true });
    await Theme.destroy({ where: {}, force: true });
    await Level.destroy({ where: {}, force: true });
    await Grade.destroy({ where: {}, force: true });
    console.log('✅ Toutes les tables ont été vidées !\n');

    // Synchroniser toutes les tables
    console.log('🔄 Synchronisation des tables...');
    await User.sync();
    await Theme.sync();
    await Level.sync();
    await Grade.sync();
    await Course.sync();
    await Chapter.sync();
    await Paragraph.sync();
    await Formation.sync();
    await FormationCourse.sync();
    await Test.sync();
    await UserCourse.sync();
    console.log('✅ Toutes les tables sont synchronisées\n');

    // Exécuter les seeds dans l'ordre
    console.log('🎨 Création des thèmes...');
    await seedThemes();
    console.log('');

    console.log('📊 Création des niveaux...');
    await seedLevels();
    console.log('');

    console.log('🏫 Création des classes...');
    await seedGrades();
    console.log('');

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

    console.log('💾 Ajout des achats utilisateurs...');
    await userCourseSeeds();
    console.log('');

    console.log('🎉 Tous les seeds ont été exécutés avec succès !');
    console.log('\n📊 Résumé :');
    console.log('- 8 thèmes créés (Mathématiques, Français, Histoire, etc.)');
    console.log('- 4 niveaux créés (Débutant, Intermédiaire, Avancé, Expert)');
    console.log('- 13 classes créées (CP à Supérieur)');
    console.log('- 5 utilisateurs créés (1 admin + 4 utilisateurs)');
    console.log('- 3 cours créés (JavaScript, React, Node.js)');
    console.log('- 3 formations créées (Full Stack, Frontend, Backend)');
    console.log('- 2 tests créés (JavaScript et React)');
    console.log('- 5 achats utilisateurs créés');

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors de l\'exécution des seeds:', error);
    process.exit(1);
  }
};

runAllSeeds(); 