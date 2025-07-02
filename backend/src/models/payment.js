const { DataTypes } = require('sequelize');
const { sequelize } = require('./user');

const Payment = sequelize.define('Payment', {
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  amount: { type: DataTypes.FLOAT, allowNull: false },
  status: { type: DataTypes.STRING, allowNull: false }
}, {
  tableName: 'payments',
  timestamps: false
});

module.exports = Payment; 