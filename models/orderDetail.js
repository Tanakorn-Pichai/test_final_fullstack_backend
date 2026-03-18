module.exports = (sequelize, DataTypes) => {
  return sequelize.define('order_detail', {
    quantity: DataTypes.STRING,
    price: DataTypes.FLOAT,
  });
};
