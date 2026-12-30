const mongoose = require ('mongoose');

const customerchema = new mongoose.Schema({
    name :{
        type: String,
        required:[true, 'Customer name is required'],
        trim: true,
    },
    phone :{
        type: String,
        default: '',
        trim: true,
    },
    address :{
        type: String,
        default:'',
    },
    note :{
        type:String,
        default:'',
    },
}, {
    timestamps:true,
})
const Customer = mongoose.model('Customer', customerSchema);

module.exports = Customer;