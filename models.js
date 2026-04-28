const { DataTypes } = require('sequelize');
const sequelize = require('./database');

// 1. Категория
const Category = sequelize.define('Category', {
  name: { type: DataTypes.STRING, allowNull: false }
});

// 2. Товар
const Product = sequelize.define('Product', {
  title: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.INTEGER }
});

// 3. Отзыв
const Review = sequelize.define('Review', {
  content: { type: DataTypes.TEXT },
  rating: { type: DataTypes.INTEGER }
});

// Связи
Category.hasMany(Product);
Product.belongsTo(Category);

Product.hasMany(Review);
Review.belongsTo(Product);

module.exports = { Category, Product, Review };