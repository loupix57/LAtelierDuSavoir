const { Formation, FormationCourse, Course } = require('../../src/models');

const formationSeeds = async () => {
  try {
    // Supprimer les données existantes
    await FormationCourse.destroy({ where: {} });
    await Formation.destroy({ where: {} });

    // Récupérer les cours existants
    const jsCourse = await Course.findOne({ where: { title: 'Introduction au JavaScript' } });
    const reactCourse = await Course.findOne({ where: { title: 'React pour débutants' } });
    const nodeCourse = await Course.findOne({ where: { title: 'Node.js et Express' } });

    console.log('Cours trouvés:', {
      js: jsCourse?.id,
      react: reactCourse?.id,
      node: nodeCourse?.id
    });

    if (!jsCourse || !reactCourse || !nodeCourse) {
      throw new Error('Tous les cours doivent être créés avant les formations');
    }

    // Formation 1: Développement Web Full Stack
    const fullstackFormation = await Formation.create({
      title: 'Développement Web Full Stack',
      description: 'Devenez développeur web complet avec cette formation complète',
      content: 'Cette formation vous apprendra à créer des applications web complètes, du frontend au backend.',
      price: 199.99,
      duration: 600, // minutes
      level: 'intermédiaire'
    });

    console.log('Formation Full Stack créée avec ID:', fullstackFormation.id);

    // Associer les cours à la formation
    await FormationCourse.create({
      formation_id: fullstackFormation.id,
      course_id: jsCourse.id,
      order: 1
    });

    await FormationCourse.create({
      formation_id: fullstackFormation.id,
      course_id: reactCourse.id,
      order: 2
    });

    await FormationCourse.create({
      formation_id: fullstackFormation.id,
      course_id: nodeCourse.id,
      order: 3
    });

    // Formation 2: Spécialisation Frontend
    const frontendFormation = await Formation.create({
      title: 'Spécialisation Frontend',
      description: 'Maîtrisez les technologies frontend modernes',
      content: 'Cette formation se concentre sur les technologies frontend : HTML, CSS, JavaScript et React.',
      price: 149.99,
      duration: 400,
      level: 'débutant'
    });

    console.log('Formation Frontend créée avec ID:', frontendFormation.id);

    await FormationCourse.create({
      formation_id: frontendFormation.id,
      course_id: jsCourse.id,
      order: 1
    });

    await FormationCourse.create({
      formation_id: frontendFormation.id,
      course_id: reactCourse.id,
      order: 2
    });

    // Formation 3: Backend avec Node.js
    const backendFormation = await Formation.create({
      title: 'Backend avec Node.js',
      description: 'Développez des APIs robustes avec Node.js',
      content: 'Apprenez à créer des serveurs web, des APIs REST et à gérer les bases de données.',
      price: 179.99,
      duration: 480,
      level: 'avancé'
    });

    console.log('Formation Backend créée avec ID:', backendFormation.id);

    await FormationCourse.create({
      formation_id: backendFormation.id,
      course_id: nodeCourse.id,
      order: 1
    });

    console.log('✅ Seeds formations créés avec succès !');
  } catch (error) {
    console.error('❌ Erreur lors de la création des seeds formations:', error);
  }
};

module.exports = formationSeeds; 