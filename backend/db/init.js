const { User, Course, Chapter, Paragraph, Formation, Test, sequelize } = require('../src/models');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('Connexion à la base OK');
    await User.sync();
    console.log('Table User synchronisée !');
    await Course.sync();
    console.log('Table Course synchronisée !');
    await Chapter.sync();
    console.log('Table Chapter synchronisée !');
    await Paragraph.sync();
    console.log('Table Paragraph synchronisée !');
    await Formation.sync();
    console.log('Table Formation synchronisée !');
    await Test.sync();
    console.log('Table Test synchronisée !');
    console.log('Toutes les tables sont synchronisées !');
    process.exit(0);
  } catch (err) {
    console.error("Erreur lors de l'init Sequelize :", err);
    process.exit(1);
  }
})(); 