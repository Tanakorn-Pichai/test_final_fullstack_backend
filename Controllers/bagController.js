const { Bag } = require('../models');

// =======================
// GET
// =======================
exports.getAllBags = async (req, res) => {
  try {
    const bags = await Bag.findAll();
    res.json(bags);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};




// =======================
// POST
// =======================
exports.createBag = async (req, res) => {
  try {
    const { name, brand, price, stock } = req.body;

    const newBag = await Bag.create({
      name,
      brand,
      price,
      stock
    });

    res.status(201).json(newBag);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};





// =======================
// PUT
// =======================
exports.updateBag = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, brand, price, stock } = req.body;

    const bag = await Bag.findByPk(id);

    if (!bag) {
      return res.status(404).json({ message: 'Bag not found' });
    }

    await bag.update({ name, brand, price, stock });

    res.json({
      message: 'Bag updated',
      data: bag
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// =======================
// DELETE
// =======================
exports.deleteBag = async (req, res) => {
  try {
    const { id } = req.params;

    const bag = await Bag.findByPk(id);

    if (!bag) {
      return res.status(404).json({ message: 'Bag not found' });
    }

    await bag.destroy();

    res.json({
      message: 'Bag deleted'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};




// =======================
// 🔍 GET BY ID
// =======================
exports.getBagById = async (req, res) => {
  try {
    const { id } = req.params;

    const bag = await Bag.findByPk(id);

    if (!bag) {
      return res.status(404).json({ message: 'Bag not found' });
    }

    res.json(bag);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};