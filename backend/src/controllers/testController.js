const testService = require('../services/testService');

const testController = {
  async create(req, res) {
    try {
      const { course_id, title, questions } = req.body;
      // Si questions est un tableau, on le stringifie
      const questionsStr = Array.isArray(questions) ? JSON.stringify(questions) : questions;
      const test = await testService.createTest(course_id, title, questionsStr);
      res.status(201).json(test);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async getById(req, res) {
    try {
      const test = await testService.getTestById(req.params.id);
      if (!test) return res.status(404).json({ error: 'Test non trouvé' });
      res.json(test);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async getAll(req, res) {
    try {
      const { page, limit, search } = req.query;
      const tests = await testService.getAllTests({
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10,
        search: search || ''
      });
      res.json(tests.rows || []);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async update(req, res, next) {
    try {
      await testService.updateTest(req.params.id, req.body);
      res.json({ success: true });
    } catch (err) {
      next(err);
    }
  }
};

module.exports = testController; 