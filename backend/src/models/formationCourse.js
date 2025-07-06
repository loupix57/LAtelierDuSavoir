const { DataTypes } = require('sequelize');
const { sequelize } = require('./user');

const FormationCourse = sequelize.define('FormationCourse', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  formation_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  course_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  order: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: 'formation_courses',
  timestamps: false
});

module.exports = FormationCourse; 