const Category = require("../model/Category");

//get all category
const getAllCategories = async (req, res) => {
  try {
    // 1. Find all categories sorted by name
    const categories = await Category.find().sort("name");

    // 2. Send response
    res.status(200).json({
      status: "success",
      data: {
        count: categories.length, //count
        categories, //array obj
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

//create a category
const createCategory = async (req, res) => {
  try {
    // 1. Read input
    const { name, note } = req.body;

    // 2. Validate name
    if (!name) {
      return res.status(400).json({
        status: "fail",
        message: "Category name is required",
      });
    }

    // 3. Create document
    const category = await Category.create({ name, note });

    // 4. Send response
    res.status(201).json({
      status: "success",
      data: { category },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

//get one category
const getCategory = async (req,res) => {
    const category = Category.fineById(req.pararam.id);

    if(!category){
        return res.status(404).json({
            status: 'fail',
            message: 'category not found'
        })
    }

    return res.status(200).json({
        status: 'success',
        data: { category }
    })
}

//update
const updateCategory = async (req, res) => {
  try {
    // 1. Prepare updates
    const updates = {};
    if (req.body.name !== undefined) updates.name = req.body.name;
    if (req.body.note !== undefined) updates.note = req.body.note;

    // 2. Update category
    const category = await Category.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: 'after',
      runValidators: true,
    });

    // 3. Check if found
    if (!category) {
      return res.status(404).json({
        status: 'fail',
        message: 'Category not found',
      });
    }

    // 4. Send response
    res.status(200).json({
      status: 'success',
      data: { category },
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
};

//delete category
const deleteCategory = async (req, res) => {
  try {
    // 1. Find category
    const category = await Category.findById(req.params.id);

    // 2. Check if found
    if (!category) {
      return res.status(404).json({
        status: 'fail',
        message: 'Category not found',
      });
    }

    // 3. Check if products still use this category
    const productCount = await Product.countDocuments({ category: category._id });// >0
    if (productCount > 0) {
      return res.status(400).json({
        status: 'fail',
        message: 'Cannot delete a category that still has products',
      });
    }

    // 4. Delete document
    await category.deleteOne();

    // 5. Send response
    res.status(200).json({
      status: 'success',
      data: {
        message: 'Category deleted successfully',
      },
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
};

module.exports = {getAllCategories, getCategory,createCategory,updateCategory,deleteCategory}
