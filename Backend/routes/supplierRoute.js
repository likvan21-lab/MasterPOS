const {getAllSupplier,createSupplier,updateSupplier,deleteSupplier} = require('../controller/supplierController')
const express = require('express')
const router = express.Router()
const {checkRole} = require('../middleware/auth');

router.get('/',getAllSupplier);

router.post('/',checkRole,createSupplier);
router.put('/:id',checkRole,updateSupplier);
router.delete('/:id',checkRole,deleteSupplier);

module.exports = router;