module.exports = (err, req, res, next) => {
  console.error('Erreur attrapée par le middleware :', err);
  res.status(err.status || 500).json({
    error: err.message || 'Oups, une erreur est survenue.'
  });
}; 