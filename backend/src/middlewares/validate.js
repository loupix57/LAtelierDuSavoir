function validate(validator) {
  return (req, res, next) => {
    const result = validator(req.body);
    if (result !== true) {
      return res.status(400).json({ error: result || 'Données invalides' });
    }
    next();
  };
}

module.exports = validate; 