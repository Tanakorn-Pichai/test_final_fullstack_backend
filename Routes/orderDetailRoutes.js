const router = require('express').Router();
const orderDetailController = require('../Controllers/orderDetailController');

router.get('/:id', orderDetailController.getOrderDetailById);
router.get('/', orderDetailController.getAllOrderDetails);
router.post('/', orderDetailController.createOrderDetail);
router.put('/:id', orderDetailController.updateOrderDetail);
router.delete('/:id', orderDetailController.deleteOrderDetail);

module.exports = router;