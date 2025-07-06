const { User, Course, Chapter, Paragraph, Formation, Test, sequelize } = require('../src/models');
const db = require('../src/config');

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

    // Création de la table user_courses si elle n'existe pas (pour SQLite)
    db.run(`CREATE TABLE IF NOT EXISTS user_courses (
      user_id INTEGER NOT NULL,
      course_id INTEGER NOT NULL,
      progress INTEGER DEFAULT 0,
      PRIMARY KEY (user_id, course_id)
    )`, (err) => {
      if (err) {
        console.error('Erreur création table user_courses:', err.message);
      } else {
        console.log('Table user_courses synchronisée !');
      }
    });

    console.log('Toutes les tables sont synchronisées !');
    process.exit(0);
  } catch (err) {
    console.error("Erreur lors de l'init Sequelize :", err);
    process.exit(1);
  }
})(); 