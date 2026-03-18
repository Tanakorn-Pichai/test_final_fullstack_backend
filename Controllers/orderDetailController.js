const { OrderDetail } = require('../models');

// =======================
// GET
// =======================
exports.getAllOrderDetails = async (req, res) => {
  try {
    const orderDetails = await OrderDetail.findAll();
    res.json(orderDetails);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};




// =======================
// POST
// =======================
exports.createOrderDetail = async (req, res) => {
  try {
    const { quantity, price } = req.body;

    const newOrderDetail = await OrderDetail.create({
      quantity,
      price
    });

    res.status(201).json(newOrderDetail);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};





// =======================
// PUT
// =======================
exports.updateOrderDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity, price } = req.body;

    const orderDetail = await OrderDetail.findByPk(id);

    if (!orderDetail) {
      return res.status(404).json({ message: 'Order detail not found' });
    }

    await orderDetail.update({ quantity, price });

    res.json({
      message: 'Order detail updated',
      data: orderDetail
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// =======================
// DELETE
// =======================
exports.deleteOrderDetail = async (req, res) => {
  try {
    const { id } = req.params;

    const orderDetail = await OrderDetail.findByPk(id);

    if (!orderDetail) {
      return res.status(404).json({ message: 'Order detail not found' });
    }

    await orderDetail.destroy();

    res.json({
      message: 'Order detail deleted'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};




// =======================
// 🔍 GET BY ID
// =======================
exports.getOrderDetailById = async (req, res) => {
  try {
    const { id } = req.params;

    const orderDetail = await OrderDetail.findByPk(id);

    if (!orderDetail) {
      return res.status(404).json({ message: 'Order detail not found' });
    }

    res.json(orderDetail);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};