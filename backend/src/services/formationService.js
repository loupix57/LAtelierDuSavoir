const { Formation, Course } = require('../models');
const { Op } = require('sequelize');

const formationService = {
  async createFormation(title, description) {
    return Formation.create({ title, description });
  },
  async getFormationById(id) {
    return Formation.findByPk(id, {
      include: [Course]
    });
  },
  async getAllFormations({ page = 1, limit = 10, search = '' } = {}) {
    const where = search
      ? {
          [Op.or]: [
            { title: { [Op.like]: `%${search}%` } },
            { description: { [Op.like]: `%${search}%` } }
          ]
        }
      : {};
    return Formation.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      include: [Course]
    });
  },
  async addCourseToFormation(formation_id, course_id) {
    // À adapter selon la relation Formation/Course (belongsToMany ou hasMany)
    // Exemple si hasMany :
    const course = await Course.findByPk(course_id);
    if (!course) throw new Error('Course not found');
    return course.update({ formation_id });
  },
  async updateFormation(id, { title, description }) {
    return Formation.update(
      { title, description },
      { where: { id } }
    );
  }
};

module.exports = formationService; 