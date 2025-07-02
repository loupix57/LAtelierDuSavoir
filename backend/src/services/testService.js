const { Test, Course } = require('../models');
const { Op } = require('sequelize');

const testService = {
  async createTest(course_id, title, questions) {
    return Test.create({ course_id, title, questions });
  },
  async getTestById(id) {
    return Test.findByPk(id, { include: [Course] });
  },
  async getAllTests({ page = 1, limit = 10, search = '' } = {}) {
    const where = search
      ? { title: { [Op.like]: `%${search}%` } }
      : {};
    return Test.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      include: [Course]
    });
  },
  async updateTest(id, { title, questions }) {
    return Test.update(
      { title, questions },
      { where: { id } }
    );
  }
};

module.exports = testService; 