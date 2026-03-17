const { Customer } = require('../models');

// =======================
// GET
// =======================
exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.findAll();
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =======================
// POST
// =======================
exports.createCustomer = async (req, res) => {
  try {
    const { name, phone, email } = req.body;

    const newCustomer = await Customer.create({
      name,
      phone,
      email
    });

    res.status(201).json(newCustomer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =======================
// PUT
// =======================
exports.updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, email } = req.body;

    const customer = await Customer.findByPk(id);

    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    await customer.update({ name, phone, email });

    res.json({
      message: 'Customer updated',
      data: customer
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =======================
// DELETE
// =======================
exports.deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await Customer.findByPk(id);

    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    await customer.destroy();

    res.json({
      message: 'Customer deleted'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }

  
  
};

// =======================
// 🔍 GET BY ID
// =======================
exports.getCustomerById = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await Customer.findByPk(id);

    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    res.json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};