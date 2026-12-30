const express = require('express');
const router = express.Router();
const  {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require('../controller/productController');
const { checkRole } = require('../middleware/auth');

router.route('/').get(getAllProducts);
router.route('/:id').get(getProductById);

router.route('/').post(checkRole,createProduct);
router.route('/:id').put(checkRole,updateProduct);
router.route('/:id').delete(checkRole,deleteProduct);

module.exports = router;