const Product = require('../model/Product');

const getAllProducts = async(req,res)=>{
    try{
        const products = await Product.find();
        return res.status(200).json({
            message: "Products retrieved successfully", 
            data: products
        });
    }catch(err){
        return res.status(500).json({
            message: "Error getting products", error: err
        });
    }
}

const getProductById = async(req,res)=>{
    try{
        const product = await Product.findById(req.params.id)
                                    .populate('category', 'name');
        if(!product){
            return res.status(404).json({
                message: "Product not found"
            });
        }
        return res.status(200).json({
            message: "Product retrieved successfully",
            data: product
        });
    }catch(err){
        return res.status(500).json({
            message: "Error getting product",
            error: err
        });
    }
}

const createProduct = async(req,res)=>{
    try{
        const {name, category, code, imageUrl, costPrice, salePrice, currentStock, note} = req.body;
        const product = new Product({
            name,
            category,
            code,
            imageUrl,
            costPrice,
            salePrice,
            currentStock,
            note
        });
        await product.save();
        return res.status(201).json({
            message: "Product created successfully",
            data: product
        });
    }catch(err){
        return res.status(500).json({
            message: "Error creating product",
            error: err
        });
    }
}

const updateProduct = async(req,res)=>{
    try{
        const {name, category, code, imageUrl, costPrice, salePrice, currentStock, note} = req.body;
        const product = await Product.findByIdAndUpdate(req.params.id, {
            name,
            category,
            code,
            imageUrl,
            costPrice,
            salePrice,
            currentStock,
            note
        }, {new: true});
        if(!product){
            return res.status(404).json({
                message: "Product not found"
            });
        }
        return res.status(200).json({
            message: "Product updated successfully",
            data: product
        });
    }catch(err){
        return res.status(500).json({
            message: "Error updating product",
            error: err
        });
    }
}

const deleteProduct = async(req,res)=>{
    try{
        const product = await Product.findByIdAndDelete(req.params.id);
        if(!product){
            return res.status(404).json({
                message: "Product not found"
            });
        }  
        return res.status(200).json({
            message: "Product deleted successfully"
        });
    }catch(err){
        return res.status(500).json({
            message: "Error deleting product", 
            error: err
        });
    }
}

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
}
