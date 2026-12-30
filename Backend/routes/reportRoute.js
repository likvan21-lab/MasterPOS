// LESSON 2 - STEP 9: Report routes
// PURPOSE: connect sales reports, stock reports, and dashboard endpoints for admin

// 1. Load Express Router, controllers, and auth middleware
const express = require('express');
const {
  getSalesReport,
  getStockReport,
  getDashboardStats,
} = require('../controller/reportController');
const { protect, checkRole } = require('../middleware/auth');

// 2. Create the report router
const router = express.Router();

// 3. Protect all report routes and restrict them to admin only
router.use(protect, checkRole);

// 4. Report routes
router.get('/sales', getSalesReport);
router.get('/stock', getStockReport);
router.get('/dashboard', getDashboardStats);

// 5. Export the router for app.js
module.exports = router;