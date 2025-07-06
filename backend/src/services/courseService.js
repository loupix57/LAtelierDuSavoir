const { Course, Chapter, Paragraph } = require('../models');
const { Op } = require('sequelize');

const courseService = {
  async createCourse(title, description, content, created_by, theme_id = null, level_id = null, grade_id = null) {
    return Course.create({ 
      title, 
      description, 
      content, 
      created_by,
      theme_id,
      level_id,
      grade_id
    });
  },
  async getCourseById(id) {
    return Course.findByPk(id, {
      include: [{ model: Chapter, include: [Paragraph] }]
    });
  },
  async getAllCourses({ page = 1, limit = 10, search = '', theme_id = null, level_id = null, grade_id = null } = {}) {
    const where = {};
    
    // Recherche textuelle
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } }
      ];
    }
    
    // Filtres par thème, niveau et classe
    if (theme_id) {
      where.theme_id = theme_id;
    }
    if (level_id) {
      where.level_id = level_id;
    }
    if (grade_id) {
      where.grade_id = grade_id;
    }
    
    return Course.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      include: [{ model: Chapter, include: [Paragraph] }]
    });
  },
  async updateCourse(id, { title, description, content, theme_id, level_id, grade_id }) {
    return Course.update(
      { title, description, content, theme_id, level_id, grade_id },
      { where: { id } }
    );
  },
  async updateChapter(id, { title, position }) {
    return Chapter.update(
      { title, position },
      { where: { id } }
    );
  },
  async updateParagraph(id, { content, position }) {
    return Paragraph.update(
      { content, position },
      { where: { id } }
    );
  },
  // buyCourse à adapter avec le modèle UserCourse en Sequelize
};

module.exports = courseService; 