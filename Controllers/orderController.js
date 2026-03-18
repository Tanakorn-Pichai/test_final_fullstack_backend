const { Order } = require('../models');

// =======================
// GET
// =======================
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};




// =======================
// POST
// =======================
exports.createOrder = async (req, res) => {
  try {
    const { order_date, total_price } = req.body;

    const newOrder = await Order.create({
      order_date,
      total_price
    });

    res.status(201).json(newOrder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};





// =======================
// PUT
// =======================
exports.updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { order_date, total_price } = req.body;

    const order = await Order.findByPk(id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    await order.update({ order_date, total_price });

    res.json({
      message: 'Order updated',
      data: order
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// =======================
// DELETE
// =======================
exports.deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findByPk(id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    await order.destroy();

    res.json({
      message: 'Order deleted'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};




// =======================
// 🔍 GET BY ID
// =======================
exports.getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findByPk(id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};