const { Course, Chapter, Paragraph, FormationCourse, UserCourse, Theme, Level, Grade } = require('../../src/models');

const courseSeeds = async () => {
  try {
    // Supprimer d'abord les liaisons pour éviter les contraintes d'intégrité
    await UserCourse.destroy({ where: {} });
    await FormationCourse.destroy({ where: {} });
    await Paragraph.destroy({ where: {} });
    await Chapter.destroy({ where: {} });
    await Course.destroy({ where: {} });

    // Récupérer les thèmes, niveaux et classes
    const informatiqueTheme = await Theme.findOne({ where: { name: 'Informatique' } });
    const languesTheme = await Theme.findOne({ where: { name: 'Langues' } });
    
    const debutantLevel = await Level.findOne({ where: { name: 'Débutant' } });
    const intermediaireLevel = await Level.findOne({ where: { name: 'Intermédiaire' } });
    const avanceLevel = await Level.findOne({ where: { name: 'Avancé' } });
    
    const college4eme = await Grade.findOne({ where: { name: '4ème' } });
    const college3eme = await Grade.findOne({ where: { name: '3ème' } });
    const lycee2nde = await Grade.findOne({ where: { name: '2nde' } });

    // Cours 1: Introduction au JavaScript
    const jsCourse = await Course.create({
      title: 'Introduction au JavaScript',
      description: 'Apprenez les bases du JavaScript moderne',
      content: 'Un cours complet pour débuter en JavaScript',
      price: 29.99,
      duration: 120, // minutes
      level: 'débutant',
      theme_id: informatiqueTheme.id,
      level_id: debutantLevel.id,
      grade_id: college4eme.id
    });

    console.log('Cours JavaScript créé avec ID:', jsCourse.id);

    // Chapitres pour le cours JavaScript
    const jsChapter1 = await Chapter.create({
      title: 'Les variables et types de données',
      position: 1,
      course_id: jsCourse.id
    });

    await Paragraph.create({
      content: 'En JavaScript, vous pouvez déclarer des variables avec var, let ou const. La différence principale est la portée et la mutabilité.',
      order: 1,
      chapter_id: jsChapter1.id
    });

    await Paragraph.create({
      content: 'Les types de données principaux sont : String, Number, Boolean, Object, Array, null et undefined.',
      order: 2,
      chapter_id: jsChapter1.id
    });

    const jsChapter2 = await Chapter.create({
      title: 'Les fonctions',
      position: 2,
      course_id: jsCourse.id
    });

    await Paragraph.create({
      content: 'Les fonctions sont des blocs de code réutilisables. Elles peuvent être déclarées de plusieurs façons.',
      order: 1,
      chapter_id: jsChapter2.id
    });

    // Cours 2: React pour débutants
    const reactCourse = await Course.create({
      title: 'React pour débutants',
      description: 'Créez votre première application React',
      content: 'Découvrez React et ses concepts fondamentaux',
      price: 39.99,
      duration: 180,
      level: 'intermédiaire',
      theme_id: informatiqueTheme.id,
      level_id: intermediaireLevel.id,
      grade_id: college3eme.id
    });

    console.log('Cours React créé avec ID:', reactCourse.id);

    const reactChapter1 = await Chapter.create({
      title: 'Introduction à React',
      position: 1,
      course_id: reactCourse.id
    });

    await Paragraph.create({
      content: 'React est une bibliothèque JavaScript pour créer des interfaces utilisateur. Elle utilise le concept de composants.',
      order: 1,
      chapter_id: reactChapter1.id
    });

    // Cours 3: Node.js et Express
    const nodeCourse = await Course.create({
      title: 'Node.js et Express',
      description: 'Développez des APIs avec Node.js',
      content: 'Créez des serveurs web avec Node.js et Express',
      price: 49.99,
      duration: 240,
      level: 'avancé',
      theme_id: informatiqueTheme.id,
      level_id: avanceLevel.id,
      grade_id: lycee2nde.id
    });

    console.log('Cours Node.js créé avec ID:', nodeCourse.id);

    const nodeChapter1 = await Chapter.create({
      title: 'Installation et configuration',
      position: 1,
      course_id: nodeCourse.id
    });

    await Paragraph.create({
      content: 'Node.js permet d\'exécuter JavaScript côté serveur. Express est un framework web minimaliste.',
      order: 1,
      chapter_id: nodeChapter1.id
    });

    console.log('✅ Seeds cours créés avec succès !');
  } catch (error) {
    console.error('❌ Erreur lors de la création des seeds cours:', error);
  }
};

module.exports = courseSeeds; 