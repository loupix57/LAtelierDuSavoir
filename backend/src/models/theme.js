const { DataTypes } = require('sequelize');
const { sequelize } = require('./user');

const Theme = sequelize.define('Theme', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: { 
    type: DataTypes.STRING, 
    allowNull: false,
    unique: true
  },
  description: DataTypes.TEXT,
  color: {
    type: DataTypes.STRING,
    defaultValue: '#3182CE' // Couleur par défaut
  },
  icon: {
    type: DataTypes.STRING,
    defaultValue: 'book'
  }
}, {
  tableName: 'themes',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = Theme; 