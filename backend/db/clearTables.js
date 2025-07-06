const { sequelize, User, Course, Chapter, Paragraph, Formation, FormationCourse, Test, UserCourse } = require('../src/models');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('Connexion à la base OK');

    // Vider les tables de liaison d'abord
    await UserCourse.destroy({ where: {} });
    await FormationCourse.destroy({ where: {} });

    // Puis vider les tables principales
    await Test.destroy({ where: {} });
    await Paragraph.destroy({ where: {} });
    await Chapter.destroy({ where: {} });
    await Course.destroy({ where: {} });
    await Formation.destroy({ where: {} });
    await User.destroy({ where: {} });

    console.log('✅ Toutes les tables ont été vidées !');
    process.exit(0);
  } catch (err) {
    console.error('❌ Erreur lors du vidage des tables :', err);
    process.exit(1);
  }
})(); 