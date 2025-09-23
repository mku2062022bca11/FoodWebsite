// models/MenuItem.js
const mongoose = require('mongoose');

const MenuItemSchema = new mongoose.Schema({
  dish: { type: String, required: true },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  price: { type: Number, required: true },
  rating: { type: Number, default: 0 },
  like: { type: Boolean, default: false }, // favourite
  add: { type: Boolean, default: false },  // added to cart flag if needed
  cuisineType: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('MenuItem', MenuItemSchema);
