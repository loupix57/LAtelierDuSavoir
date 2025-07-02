const jwt = require('jsonwebtoken');
const db = require('../config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';

function auth(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token manquant' });
  jwt.verify(token, process.env.JWT_SECRET || 'devsecret', async (err, user) => {
    if (err) return res.status(403).json({ error: 'Token invalide' });
    // On récupère le rôle depuis la BDD si pas dans le token
    if (!user.role) {
      let query, params;
      if (isSQLite) {
        query = 'SELECT role FROM users WHERE id = ?';
        params = [user.id];
        db.get(query, params, (err, row) => {
          req.user = { ...user, role: row?.role || 'user' };
          next();
        });
      } else {
        query = 'SELECT role FROM users WHERE id = $1';
        params = [user.id];
        db.query(query, params, (err, result) => {
          req.user = { ...user, role: result?.rows?.[0]?.role || 'user' };
          next();
        });
      }
    } else {
      req.user = user;
      next();
    }
  });
}

module.exports = auth; 