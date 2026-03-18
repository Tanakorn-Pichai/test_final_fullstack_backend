module.exports = (sequelize, DataTypes) => {
  return sequelize.define('order', {
    order_date: DataTypes.INTEGER,
    total_price: DataTypes.DECIMAL(10, 2),
  });
};

