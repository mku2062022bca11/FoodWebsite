// controllers/cartController.js
const CartItem = require('../models/CartItems');
const MenuItem = require('../models/MenuItem');

exports.getCart = async (req, res) => {
  try {
    const items = await CartItem.find().populate('menuItem');
    res.json({ success: true, data: items });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const { menuItemId, count = 1 } = req.body;
    if (!menuItemId) return res.status(400).json({ success: false, message: 'menuItemId required' });

    const menuItem = await MenuItem.findById(menuItemId);
    if (!menuItem) return res.status(404).json({ success: false, message: 'Menu item not found' });

    // if item exists in cart, increment count
    let cartItem = await CartItem.findOne({ menuItem: menuItemId });
    if (cartItem) {
      cartItem.count += Number(count);
      await cartItem.save();
    } else {
      cartItem = new CartItem({
        menuItem: menuItem._id,
        dish: menuItem.dish,
        price: menuItem.price,
        count: Number(count)
      });
      await cartItem.save();
    }

    // Optionally set menuItem.add = true
    menuItem.add = true;
    await menuItem.save();

    res.status(201).json({ success: true, data: cartItem });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateCartItem = async (req, res) => {
  try {
    const id = req.params.id;
    const { count } = req.body;
    const item = await CartItem.findByIdAndUpdate(id, { count }, { new: true });
    if (!item) return res.status(404).json({ success: false, message: 'Cart item not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.removeCartItem = async (req, res) => {
  try {
    const id = req.params.id;
    const removed = await CartItem.findByIdAndDelete(id);
    if (!removed) return res.status(404).json({ success: false, message: 'Cart item not found' });

    // Optionally update menuItem.add flag to false
    if (removed.menuItem) {
      const menuItem = await MenuItem.findById(removed.menuItem);
      if (menuItem) {
        menuItem.add = false;
        await menuItem.save();
      }
    }

    res.json({ success: true, message: 'Removed', data: removed });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.clearCart = async (req, res) => {
  try {
    await CartItem.deleteMany({});
    // Reset add flags on menu items
    await MenuItem.updateMany({}, { add: false });
    res.json({ success: true, message: 'Cart cleared' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
