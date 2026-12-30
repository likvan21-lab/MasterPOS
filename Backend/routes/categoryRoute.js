// LESSON 2 - STEP 5: Category routes
// PURPOSE: connect category URLs and protect modifications for admin only

// 1. Load Express Router, controllers, and auth middleware
const express = require('express');
const {getAllCategories, getCategory,createCategory,updateCategory,deleteCategory}= require('../controller/categoryController');
const {checkRole}= require('../middleware/auth');
// 2. Create the category router
const router = express.Router();
// 4. Routes for the collection (/api/v1/categories)
router.get('/',getAllCategories); //get all
router.get('/:id',getCategory); // get one


router.post('/',checkRole,createCategory); //create
router.put('/:id',checkRole,updateCategory); //update 
router.delete('/:id',checkRole,deleteCategory); //delete

module.exports = router; 