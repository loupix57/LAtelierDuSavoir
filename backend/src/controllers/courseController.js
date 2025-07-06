const courseService = require('../services/courseService');
const Chapter = require('../models/chapter');
const Paragraph = require('../models/paragraph');
const { Theme, Level, Grade } = require('../models');

const courseController = {
  async create(req, res) {
    try {
      const { title, description, content, created_by, theme_id, level_id, grade_id } = req.body;
      const course = await courseService.createCourse(title, description, content, created_by, theme_id, level_id, grade_id);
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
      
      // On ajoute les relations avec les nouveaux modèles
      if (course.theme_id) {
        course.theme = await Theme.findByPk(course.theme_id);
      }
      if (course.level_id) {
        course.level = await Level.findByPk(course.level_id);
      }
      if (course.grade_id) {
        course.grade = await Grade.findByPk(course.grade_id);
      }
      
      res.json(course);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async getAll(req, res) {
    try {
      const { page, limit, search, theme_id, level_id, grade_id } = req.query;
      const courses = await courseService.getAllCourses({
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10,
        search: search || '',
        theme_id: theme_id ? parseInt(theme_id) : null,
        level_id: level_id ? parseInt(level_id) : null,
        grade_id: grade_id ? parseInt(grade_id) : null
      });
      
      // Ajouter les relations pour chaque cours
      const coursesWithRelations = await Promise.all(
        courses.rows.map(async (course) => {
          if (course.theme_id) {
            course.theme = await Theme.findByPk(course.theme_id);
          }
          if (course.level_id) {
            course.level = await Level.findByPk(course.level_id);
          }
          if (course.grade_id) {
            course.grade = await Grade.findByPk(course.grade_id);
          }
          return course;
        })
      );
      
      res.json(coursesWithRelations || []);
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