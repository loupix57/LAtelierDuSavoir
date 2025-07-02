const { DataTypes } = require('sequelize');
const { sequelize } = require('./user');

const Paragraph = sequelize.define('Paragraph', {
  chapter_id: { type: DataTypes.INTEGER, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  position: { type: DataTypes.INTEGER, defaultValue: 0 }
}, {
  tableName: 'paragraphs',
  timestamps: false
});

module.exports = Paragraph; 