const { DataTypes } = require('sequelize');
const { sequelize } = require('./user');

const Course = sequelize.define('Course', {
  title: { type: DataTypes.STRING, allowNull: false },
  description: DataTypes.TEXT,
  content: DataTypes.TEXT,
  created_by: DataTypes.INTEGER,
  theme_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'themes',
      key: 'id'
    }
  },
  level_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'levels',
      key: 'id'
    }
  },
  grade_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'grades',
      key: 'id'
    }
  }
}, {
  tableName: 'courses',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

module.exports = Course; 