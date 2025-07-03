const formationService = require('../services/formationService');

const formationController = {
  async create(req, res) {
    try {
      const { title, description } = req.body;
      const formation = await formationService.createFormation(title, description);
      res.status(201).json(formation);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async getById(req, res) {
    try {
      const formation = await formationService.getFormationById(req.params.id);
      if (!formation) return res.status(404).json({ error: 'Formation non trouvée' });
      res.json(formation);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async getAll(req, res) {
    try {
      const { page, limit, search } = req.query;
      const formations = await formationService.getAllFormations({
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10,
        search: search || ''
      });
      res.json(formations.rows || []);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async addCourse(req, res) {
    try {
      const { formation_id, course_id } = req.body;
      const result = await formationService.addCourseToFormation(formation_id, course_id);
      res.status(201).json(result);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async update(req, res, next) {
    try {
      await formationService.updateFormation(req.params.id, req.body);
      res.json({ success: true });
    } catch (err) {
      next(err);
    }
  }
};

module.exports = formationController; 