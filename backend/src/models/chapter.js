const { DataTypes } = require('sequelize');
const { sequelize } = require('./user');

const Chapter = sequelize.define('Chapter', {
  course_id: { type: DataTypes.INTEGER, allowNull: false },
  title: { type: DataTypes.STRING, allowNull: false },
  position: { type: DataTypes.INTEGER, defaultValue: 0 }
}, {
  tableName: 'chapters',
  timestamps: false
});

module.exports = Chapter; 