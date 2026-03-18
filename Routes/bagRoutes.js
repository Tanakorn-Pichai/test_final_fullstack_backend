const router = require('express').Router();
const bagController = require('../Controllers/bagController');

router.get('/:id', bagController.getBagById);
router.get('/', bagController.getAllBags);
router.post('/', bagController.createBag);
router.put('/:id', bagController.updateBag);
router.delete('/:id', bagController.deleteBag);

module.exports = router;