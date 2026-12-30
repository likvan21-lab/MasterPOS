const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name:{
        type: String,
        required:true,
        trim: true
    },
    category:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    code:{
        type: String,
        unique: true,
        trim: true
    },
    imageUrl:{
        type: String,
        default: '', // ../public/upload/image.jpg
        trim: true
    },
      costPrice: {
      type: Number,
      required: [true, 'Cost price is required'],
      min: [0, 'Cost price cannot be negative'],
    },
    salePrice: {
      type: Number,
      required: [true, 'Sale price is required'],
      min: [0, 'Sale price cannot be negative'],
    },
    currentStock: {
      type: Number,
      default: 0,
      min: [0, 'Stock cannot be negative'],
    },
    note: {
      type: String,
      default: '',
    },
},{
    timestamps: true
})

const Product = mongoose.model('Product',productSchema);
module.exports = Product;