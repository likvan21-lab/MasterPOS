const mongoose = require('mongoose');

const categorySchema = mongoose.Schema({
    name:{
        type: String,
        required: true,
        unique: true
    },
    note:{
        type: String,
        default: ''
    }
},{
    timestamps: true, // createdAt, updatedAt
});

// 3. Create and export the Category model
const Category = mongoose.model('Category', categorySchema);
module.exports = Category;

// find()
//create()
//findOne()
//....

