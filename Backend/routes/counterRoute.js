const express = require('express');
const router = express.Router();
const { getCounters } = require('../controller/counterController');

// GET /api/counters
router.route('/').get(getCounters);

module.exports = router;