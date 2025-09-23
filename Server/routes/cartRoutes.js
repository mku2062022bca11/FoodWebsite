// routes/cartRoutes.js
const express = require('express');
const router = express.Router();
const cartCtrl = require('../controllers/cartController');

router.get('/', cartCtrl.getCart);
router.post('/', cartCtrl.addToCart);
router.put('/:id', cartCtrl.updateCartItem);
router.delete('/:id', cartCtrl.removeCartItem);
router.delete('/', cartCtrl.clearCart);

module.exports = router;
