const express= require('express');
const Sequelize = require('sequelize');
const app = express(); 
app.use(express.json());
const sequelize= new Sequelize('database','username','password',{
    host: 'localhost',
    dialect:'sqlite',
   storage: './Database/Bagshop.sqlite'

});
const Bag = sequelize.define('bag', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: Sequelize.STRING,
    allowNull: false
  },
  brand: {
    type: Sequelize.STRING,
    allowNull: false
  },
  price: {
    type: Sequelize.FLOAT,
    allowNull: false
  },
  stock: {
    type: Sequelize.INTEGER,
    allowNull: false
  }
});
const Customer = sequelize.define('customer', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: Sequelize.STRING,
    allowNull: false
  },
  phone: {
    type: Sequelize.STRING
  },
  email: {
    type: Sequelize.STRING
  }
});
const Order = sequelize.define('order', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  order_date: {
    type: Sequelize.DATE,
    allowNull: false
  },
  total_price: {
    type: Sequelize.FLOAT,
    allowNull: false
  }
});
const OrderDetail = sequelize.define('order_detail', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  quantity: {
    type: Sequelize.INTEGER,
    allowNull: false
  },
  price: {
    type: Sequelize.FLOAT,
    allowNull: false
  }
});

//สร้างความสัมพันธ์ระหว่างตาราง
// Customer -> Order
Customer.hasMany(Order);
Order.belongsTo(Customer);

// Order -> OrderDetail
Order.hasMany(OrderDetail);
OrderDetail.belongsTo(Order);

// Bag -> OrderDetail
Bag.hasMany(OrderDetail);
OrderDetail.belongsTo(Bag);

sequelize.sync().then(() => {
    console.log(`หวัดดีจ้าาาาาาาาาาาาาาาาาาาาาาาาาาาาาา`);

}).catch(err => {
  console.error('Database sync error:', err)
})