const db = require('../../src/config');

const userCourseSeeds = async () => {
  try {
    // Supprimer les achats existants
    await new Promise((resolve, reject) => {
      db.run('DELETE FROM user_courses', [], err => {
        if (err) return reject(err);
        resolve();
      });
    });

    // Ajout d'achats fictifs (user_id, course_id, progress)
    const achats = [
      { user_id: 2, course_id: 3, progress: 100 }, // Marie a acheté JavaScript
      { user_id: 2, course_id: 4, progress: 0 },   // Marie a acheté React
      { user_id: 3, course_id: 3, progress: 50 },  // Jean a acheté JavaScript
      { user_id: 4, course_id: 5, progress: 0 },   // Sophie a acheté Node.js
      { user_id: 5, course_id: 4, progress: 0 },   // Pierre a acheté React
    ];

    for (const achat of achats) {
      await new Promise((resolve, reject) => {
        db.run('INSERT INTO user_courses (user_id, course_id, progress) VALUES (?, ?, ?)', [achat.user_id, achat.course_id, achat.progress], err => {
          if (err) return reject(err);
          resolve();
        });
      });
    }

    console.log('✅ Seeds user_courses (achats) créés avec succès !');
  } catch (error) {
    console.error('❌ Erreur lors de la création des seeds user_courses:', error);
  }
};

module.exports = userCourseSeeds; 