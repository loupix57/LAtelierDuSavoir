const { DataTypes } = require('sequelize');
const { sequelize } = require('./user');

const Formation = sequelize.define('Formation', {
  title: { type: DataTypes.STRING, allowNull: false },
  description: DataTypes.TEXT
}, {
  tableName: 'formations',
  timestamps: false
});

module.exports = Formation; 