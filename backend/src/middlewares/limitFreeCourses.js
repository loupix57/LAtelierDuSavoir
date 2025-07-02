const db = require('../config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';

const MAX_FREE_COURSES = 3;

async function limitFreeCourses(req, res, next) {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ error: 'Non autorisé' });

  // On suppose qu'on a une table user_courses pour suivre les accès
  let query, params;
  if (isSQLite) {
    query = 'SELECT COUNT(*) as count FROM user_courses WHERE user_id = ?';
    params = [userId];
  } else {
    query = 'SELECT COUNT(*) as count FROM user_courses WHERE user_id = $1';
    params = [userId];
  }

  try {
    let count = 0;
    if (isSQLite) {
      await new Promise((resolve, reject) => {
        db.get(query, params, (err, row) => {
          if (err) return reject(err);
          count = row.count;
          resolve();
        });
      });
    } else {
      const result = await db.query(query, params);
      count = result.rows[0].count;
    }
    if (count >= MAX_FREE_COURSES) {
      return res.status(403).json({ error: 'Limite de cours gratuits atteinte. Passe à la version payante pour continuer !' });
    }
    next();
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
}

module.exports = limitFreeCourses; 