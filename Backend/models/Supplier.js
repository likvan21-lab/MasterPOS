
const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
    businessName: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
        unique: true,
    },
    address: {
        type: String,
        default: '',
    },
    note: {
        type: String,
        default: '',
    }
}, {
    timestamps: true
});

const Supplier = mongoose.model('Supplier', supplierSchema);

module.exports = Supplier;
