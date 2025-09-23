// routes/menuRoutes.js
const express = require('express');
const router = express.Router();
const menuCtrl = require('../controllers/menuController');

// get grouped menu
router.get('/', menuCtrl.getAllMenu);
// get single cuisine
router.get('/:cuisine', menuCtrl.getByCuisine);
// create item (admin/seed)
router.post('/', menuCtrl.createMenuItem);
// update item
router.put('/:id', menuCtrl.updateMenuItem);
// toggle like
router.patch('/:id/like', menuCtrl.toggleLike);
// toggle add (cart flag)
router.patch('/:id/add', menuCtrl.toggleAdd);

module.exports = router;
