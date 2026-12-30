const mongoose = require ('mongoose');

const categorySchema = mongoose.Schema({
name:{
    type: String,
    required: true,
    unique:true
},
note:{
    type: String,
    default: ''
}
},{
    timestamps: true, //createdAt, UpdatedAt
});

const Category = mongoose.model('Category', categorySchema);
module.exports = Category;