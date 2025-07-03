const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

function getTestToken(user = { id: 1, email: 'test@mail.com', role: 'admin' }) {
  return jwt.sign(user, JWT_SECRET, { expiresIn: '1h' });
}

module.exports = { getTestToken }; 