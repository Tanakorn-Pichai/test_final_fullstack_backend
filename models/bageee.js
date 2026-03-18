module.exports = (sequelize, DataTypes) => {
  return sequelize.define('bags', {
    name: DataTypes.STRING,
    brand: DataTypes.STRING,
    price: DataTypes.DECIMAL(10, 2),
    stock: DataTypes.INTEGER
  });
};
