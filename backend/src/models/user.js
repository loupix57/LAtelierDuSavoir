const { Sequelize, DataTypes } = require('sequelize');
const env = process.env.NODE_ENV || 'dev';
const config = require(`../../../environnement/${env}.js`);

let sequelize;
if (config.DATABASE.client === 'postgres') {
  sequelize = new Sequelize(config.DATABASE.postgresUrl, {
    dialect: 'postgres',
    logging: false,
        });
      } else {
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: config.DATABASE.sqlitePath,
    logging: false,
  });
}

const User = sequelize.define('User', {
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { isEmail: true }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING
  },
  role: {
    type: DataTypes.STRING,
    defaultValue: 'user',
    validate: {
      isIn: [['admin', 'auteur', 'moderateur', 'user']]
    }
  }
}, {
  tableName: 'users',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

module.exports = { User, sequelize }; 