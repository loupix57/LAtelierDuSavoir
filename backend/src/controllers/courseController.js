const courseService = require('../services/courseService');
const Chapter = require('../models/chapter');
const Paragraph = require('../models/paragraph');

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
      // On ajoute les chapitres et paragraphes
      const chapters = await Chapter.findByCourse(course.id);
      for (let i = 0; i < chapters.length; i++) {
        chapters[i].paragraphs = await Paragraph.findByChapter(chapters[i].id);
      }
      course.chapters = chapters;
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
      res.json(courses.rows || []);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async updateCourse(req, res, next) {
    try {
      await courseService.updateCourse(req.params.id, req.body);
      res.json({ success: true });
    } catch (err) {
      next(err);
    }
  },
  async updateChapter(req, res, next) {
    try {
      await courseService.updateChapter(req.params.id, req.body);
      res.json({ success: true });
    } catch (err) {
      next(err);
    }
  },
  async updateParagraph(req, res, next) {
    try {
      await courseService.updateParagraph(req.params.id, req.body);
      res.json({ success: true });
    } catch (err) {
      next(err);
    }
  },
  async buyCourse(req, res, next) {
    try {
      await courseService.buyCourse(req.user.id, req.params.id);
      res.json({ success: true, message: 'Cours débloqué !' });
    } catch (err) {
      next(err);
    }
  }
};

module.exports = courseController; 