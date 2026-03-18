const router = require('express').Router();
const customerController = require('../Controllers/customerController');

router.get('/:id', customerController.getCustomerById);
router.get('/', customerController.getAllCustomers);
router.post('/', customerController.createCustomer);
router.put('/:id', customerController.updateCustomer);
router.delete('/:id', customerController.deleteCustomer);

module.exports = router;