const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite' // База данных сохранится в этом файле
});

module.exports = sequelize;