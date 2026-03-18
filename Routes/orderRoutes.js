const router = require('express').Router();
const orderController = require('../Controllers/orderController');

router.get('/:id', orderController.getOrderById);
router.get('/', orderController.getAllOrders);
router.post('/', orderController.createOrder);
router.put('/:id', orderController.updateOrder);
router.delete('/:id', orderController.deleteOrder);

module.exports = router;