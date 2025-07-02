const { DataTypes } = require('sequelize');
const { sequelize } = require('./user');

const Test = sequelize.define('Test', {
  course_id: { type: DataTypes.INTEGER, allowNull: false },
  title: { type: DataTypes.STRING, allowNull: false },
  questions: { type: DataTypes.TEXT, allowNull: false }
}, {
  tableName: 'tests',
  timestamps: false
});

module.exports = Test; 