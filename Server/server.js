// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const menuRoutes = require('./routes/menuRoutes');
const cartRoutes = require('./routes/cartRoutes');
const authRoutes= require('./routes/authRoutes.js')

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
connectDB();

// connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/foodmenu');

app.get('/', (req, res) => res.send('Food Menu API Running'));

// routes
app.use('/menu', menuRoutes);
app.use('/cart', cartRoutes);
app.use('/api/user', authRoutes)
// error handler (basic)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, message: 'Server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
