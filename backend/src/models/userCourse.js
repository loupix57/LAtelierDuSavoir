const { DataTypes } = require('sequelize');
const { sequelize } = require('./user');

const UserCourse = sequelize.define('UserCourse', {
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true
  },
  course_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true
  },
  progress: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'user_courses',
  timestamps: false
});

module.exports = UserCourse; 