const { Course, Chapter, Paragraph } = require('../models');
const { Op } = require('sequelize');

const courseService = {
  async createCourse(title, description, content, created_by) {
    return Course.create({ title, description, content, created_by });
  },
  async getCourseById(id) {
    return Course.findByPk(id, {
      include: [{ model: Chapter, include: [Paragraph] }]
    });
  },
  async getAllCourses({ page = 1, limit = 10, search = '' } = {}) {
    const where = search
      ? {
          [Op.or]: [
            { title: { [Op.like]: `%${search}%` } },
            { description: { [Op.like]: `%${search}%` } }
          ]
        }
      : {};
    return Course.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      include: [{ model: Chapter, include: [Paragraph] }]
    });
  },
  async updateCourse(id, { title, description, content }) {
    return Course.update(
      { title, description, content },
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