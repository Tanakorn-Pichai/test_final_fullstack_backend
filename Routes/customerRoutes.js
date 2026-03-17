const router = require('express').Router();
const customerController = require('../Controllers/customerController');

router.get('/:id', customerController.getCustomerById);

// 🔍 GET - ดึงข้อมูลทั้งหมด
router.get('/', customerController.getAllCustomers);

// ➕ POST - เพิ่มข้อมูล
router.post('/', customerController.createCustomer);

// 🔄 PUT - แก้ไขข้อมูล
router.put('/:id', customerController.updateCustomer);

// ❌ DELETE - ลบข้อมูล
router.delete('/:id', customerController.deleteCustomer);

module.exports = router;