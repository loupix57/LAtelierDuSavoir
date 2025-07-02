const { User } = require('../models');

const userService = {
  async createUser(email, password, name) {
    // Ici tu pourrais ajouter des vérifs, hash du mot de passe, etc.
    // Pour l'instant, on fait simple
    const existing = await User.findOne({ where: { email } });
    if (existing) throw new Error('Email déjà utilisé');
    return User.create({ email, password, name });
  },
  async getUserById(id) {
    return User.findByPk(id);
  },
  async getAllUsers() {
    return User.findAll();
  }
};

module.exports = userService; 