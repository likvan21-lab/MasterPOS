const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        trim: true
    },
    phone:{
        type: String,
        required: true
    },
    address:{
        type: String,
        default: ''
    },
    note:{
        type: String,
        default: ''
    }
},{
    timestamps: true
})

const Customer = mongoose.model('Customer',customerSchema)

module.exports = Customer