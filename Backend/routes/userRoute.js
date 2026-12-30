//userRoute.js
const express = require('express');
const router = express.Router();
const userController = require('../controller/userController');
const {checkRole} = require ('../middleware/auth');

router.post('/',checkRole, userController.createUser);

router.get('/',checkRole, userController.getAllUsers);
router.get('/:id',checkRole, userController.findUserById);
router.put('/:id',checkRole, userController.updateUser);

module.exports = router;