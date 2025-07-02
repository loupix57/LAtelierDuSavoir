const courseService = require('../services/courseService');

const courseController = {
  async create(req, res) {
    try {
      const { title, description, content, created_by } = req.body;
      const course = await courseService.createCourse(title, description, content, created_by);
      res.status(201).json(course);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async getById(req, res) {
    try {
      const course = await courseService.getCourseById(req.params.id);
      if (!course) return res.status(404).json({ error: 'Cours non trouvé' });
      res.json(course);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async getAll(req, res) {
    try {
      const { page, limit, search } = req.query;
      const courses = await courseService.getAllCourses({
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10,
        search: search || ''
      });
      res.json(courses);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

module.exports = courseController; 