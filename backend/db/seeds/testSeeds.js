const { Test, Course } = require('../../src/models');

const testSeeds = async () => {
  try {
    // Supprimer les tests existants
    await Test.destroy({ where: {} });

    // Récupérer le cours JavaScript
    const jsCourse = await Course.findOne({ where: { title: 'Introduction au JavaScript' } });
    console.log('Cours JavaScript trouvé pour test:', jsCourse?.id);

    if (jsCourse) {
      // Test pour le cours JavaScript
      await Test.create({
        title: 'Quiz JavaScript - Niveau débutant',
        description: 'Testez vos connaissances en JavaScript',
        questions: JSON.stringify([
          {
            question: 'Quelle est la bonne façon de déclarer une variable en JavaScript ?',
            options: [
              'var x = 5;',
              'let x = 5;',
              'const x = 5;',
              'Toutes les réponses précédentes'
            ],
            correctAnswer: 3,
            explanation: 'Les trois syntaxes sont valides en JavaScript moderne.'
          },
          {
            question: 'Quel est le résultat de typeof null ?',
            options: [
              '"null"',
              '"object"',
              '"undefined"',
              '"number"'
            ],
            correctAnswer: 1,
            explanation: 'typeof null retourne "object", c\'est un bug connu de JavaScript.'
          },
          {
            question: 'Comment déclare-t-on une fonction en JavaScript ?',
            options: [
              'function maFonction() {}',
              'const maFonction = () => {}',
              'let maFonction = function() {}',
              'Toutes les réponses précédentes'
            ],
            correctAnswer: 3,
            explanation: 'Les trois syntaxes sont valides pour déclarer une fonction.'
          }
        ]),
        passingScore: 70,
        timeLimit: 10, // minutes
        course_id: jsCourse.id
      });
    }

    // Récupérer le cours React
    const reactCourse = await Course.findOne({ where: { title: 'React pour débutants' } });
    console.log('Cours React trouvé pour test:', reactCourse?.id);

    if (reactCourse) {
      // Test pour le cours React
      await Test.create({
        title: 'Quiz React - Composants et props',
        description: 'Testez vos connaissances sur les composants React',
        questions: JSON.stringify([
          {
            question: 'Qu\'est-ce qu\'un composant React ?',
            options: [
              'Une fonction JavaScript qui retourne du HTML',
              'Un élément DOM',
              'Une classe CSS',
              'Un fichier de configuration'
            ],
            correctAnswer: 0,
            explanation: 'Un composant React est une fonction JavaScript qui retourne du JSX (HTML-like).'
          },
          {
            question: 'Comment passe-t-on des données à un composant enfant ?',
            options: [
              'Avec les props',
              'Avec les state',
              'Avec les hooks',
              'Avec les events'
            ],
            correctAnswer: 0,
            explanation: 'Les props permettent de passer des données du composant parent au composant enfant.'
          },
          {
            question: 'Quel hook utilise-t-on pour gérer l\'état local ?',
            options: [
              'useEffect',
              'useState',
              'useContext',
              'useReducer'
            ],
            correctAnswer: 1,
            explanation: 'useState est le hook principal pour gérer l\'état local d\'un composant.'
          }
        ]),
        passingScore: 70,
        timeLimit: 15,
        course_id: reactCourse.id
      });
    }

    console.log('✅ Seeds tests créés avec succès !');
  } catch (error) {
    console.error('❌ Erreur lors de la création des seeds tests:', error);
  }
};

module.exports = testSeeds; 