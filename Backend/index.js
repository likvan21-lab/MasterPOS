
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import Routes
const userRoute = require('./routes/userRoute');
const categoryRoute = require('./routes/categoryRoute');
const supplierRoute = require('./routes/supplierRoute');
const saleRoute = require('./routes/saleRoute');
const counterRoute = require('./routes/counterRoute');
const purchaseRoute = require('./routes/purchaseRoute');
const productRoute = require('./routes/productRoute');
const uploadRoute = require('./routes/uploadRoute');
const authRoute = require('./routes/authRoute');
const reportRoute = require('./routes/reportRoute');

// Import Authentication Middleware
const { protect } = require('./middleware/auth');

const app = express();

// Server Configuration
const port = process.env.PORT || 3000;
const mongoURI = process.env.MONGODB_URI;

// Middleware
app.use(express.json());
app.use(cors());

// Serve uploaded files
app.use('/uploads', express.static('public/uploads'));

// Root Route (Public)
app.get('/', (req, res) => {
  res.status(200).send('Welcome to the API');
});

// Authentication Routes (Public)
app.use('/api/auth', authRoute);

// Protected Routes
app.use(protect);

app.use('/api/users', userRoute);
app.use('/api/categories', categoryRoute);
app.use('/api/suppliers', supplierRoute);
app.use('/api/sales', saleRoute);
app.use('/api/counters', counterRoute);
app.use('/api/purchases', purchaseRoute);
app.use('/api/products', productRoute);
app.use('/api/uploads', uploadRoute);
app.use('/api/reports', reportRoute);

// 404 Route
app.use((req, res) => {
  res.status(404).json({
    status: 'fail',
    message: 'Route not found'
  });
});

// Database Connection and Server Start
mongoose.connect(mongoURI)
  .then(() => {
    console.log('MongoDB Connected Successfully!');

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB Connection Error:', err.message);
    process.exit(1);
  });

module.exports = app;
