const { DataTypes } = require('sequelize');
const { sequelize } = require('./user');

const Course = sequelize.define('Course', {
  title: { type: DataTypes.STRING, allowNull: false },
  description: DataTypes.TEXT,
  content: DataTypes.TEXT,
  created_by: DataTypes.INTEGER
}, {
  tableName: 'courses',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

module.exports = Course; 