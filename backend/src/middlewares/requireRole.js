function requireRole(roles) {
  if (!Array.isArray(roles)) roles = [roles];
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Accès réservé à certains rôles' });
    }
    next();
  };
}

module.exports = requireRole; 