// controllers/menuController.js
const MenuItem = require('../models/MenuItem');

exports.getAllMenu = async (req, res) => {
  try {
    const items = await MenuItem.find().sort({ cuisineType: 1, dish: 1 });
    // return grouped by cuisine optionally
    const grouped = items.reduce((acc, item) => {
      acc[item.cuisineType] = acc[item.cuisineType] || [];
      acc[item.cuisineType].push(item);
      return acc;
    }, {});
    res.json({ success: true, data: grouped });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getByCuisine = async (req, res) => {
  try {
    const cuisine = req.params.cuisine;
    const items = await MenuItem.find({ cuisineType: cuisine });
    res.json({ success: true, data: items });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createMenuItem = async (req, res) => {
  try {
    const item = new MenuItem(req.body);
    await item.save();
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateMenuItem = async (req, res) => {
  try {
    const id = req.params.id;
    const updated = await MenuItem.findByIdAndUpdate(id, req.body, { new: true });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.toggleLike = async (req, res) => {
  try {
    const id = req.params.id;
    const item = await MenuItem.findById(id);
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    item.like = !item.like;
    await item.save();
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.toggleAdd = async (req, res) => {
  try {
    const id = req.params.id;
    const item = await MenuItem.findById(id);
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    item.add = !item.add;
    await item.save();
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
