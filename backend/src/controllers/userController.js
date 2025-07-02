const userService = require('../services/userService');

const userController = {
  async create(req, res) {
    try {
      const { email, password, name } = req.body;
      const user = await userService.createUser(email, password, name);
      res.status(201).json(user);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async getById(req, res) {
    try {
      const user = await userService.getUserById(req.params.id);
      if (!user) return res.status(404).json({ error: 'User non trouvé' });
      res.json(user);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async getAll(req, res) {
    try {
      const { page, limit, search } = req.query;
      const users = await userService.getAllUsers({
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10,
        search: search || ''
      });
      res.json(users);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async getMe(req, res, next) {
    try {
      const user = await userService.getUserById(req.user.id);
      if (!user) return res.status(404).json({ error: 'User non trouvé' });
      res.json(user);
    } catch (err) {
      next(err);
    }
  }
};

module.exports = userController; 