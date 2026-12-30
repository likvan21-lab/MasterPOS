const {createSale,getAllSales,getSale} = require('../controller/saleController')
const express = require('express')
const router = express.Router()

router.route('/').get(getAllSales).post(createSale);
router.route('/:id').get(getSale)

module.exports = router