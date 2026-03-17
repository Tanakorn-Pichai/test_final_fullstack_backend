module.exports = (sequelize, DataTypes) => {
  return sequelize.define('customers', {
    name: DataTypes.STRING,
    phone: DataTypes.STRING,
    email: DataTypes.STRING
  });
};

