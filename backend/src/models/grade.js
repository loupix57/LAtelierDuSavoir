const { DataTypes } = require('sequelize');
const { sequelize } = require('./user');

const Grade = sequelize.define('Grade', {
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
  order: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  cycle: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'primaire' // primaire, collège, lycée
  },
  color: {
    type: DataTypes.STRING,
    defaultValue: '#E53E3E'
  }
}, {
  tableName: 'grades',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = Grade; 