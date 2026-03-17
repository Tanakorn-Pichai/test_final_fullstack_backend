const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './Database/Bagshop.sqlite'
});

// ✅ import models (ตั้งชื่อให้ตรง)
const Customer = require('./customer')(sequelize, DataTypes);
// const Bag = require('./bag')(sequelize, DataTypes);
// const Order = require('./order')(sequelize, DataTypes);
// const OrderDetail = require('./orderDetail')(sequelize, DataTypes);

// =======================
// 🔗 ความสัมพันธ์
// =======================

// // Customer -> Order
// Customer.hasMany(Order);
// Order.belongsTo(Customer);

// // Order -> OrderDetail
// Order.hasMany(OrderDetail);
// OrderDetail.belongsTo(Order);

// // Bag -> OrderDetail
// Bag.hasMany(OrderDetail);
// OrderDetail.belongsTo(Bag);

module.exports = {
  Customer,
  // Bag,
  // Order,
  // OrderDetail,
};