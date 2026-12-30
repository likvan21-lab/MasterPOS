
const mongoose = require('mongoose');

// Sale Item Schema
const saleItemSchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
            min: 1,
        },
        unitPrice: {
            type: Number,
            required: true,
            min: 0,
        },
        totalPrice: {
            type: Number,
            required: true,
            min: 0,
        },
    },
    {
        _id: false,
    }
);

// Sale Schema
const SaleSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },

        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Customer',
            default: null,
        },

        invoiceNumber: {
            type: String,
            required: [true, 'Invoice number is required'],
            unique: true,
            trim: true,
        },

        items: {
            type: [saleItemSchema],
            required: [true, 'Sale items are required'],
            validate: {
                validator: (val) => Array.isArray(val) && val.length > 0,
                message: 'Sale must have at least one item',
            },
        },

        totalCost: {
            type: Number,
            required: [true, 'Total cost is required'],
            min: 0,
        },

        paidAmount: {
            type: Number,
            default: 0,
            min: 0,
        },

        dueAmount: {
            type: Number,
            default: 0,
            min: 0,
        },

        changeAmount: {
            type: Number,
            default: 0,
            min: 0,
        },

        paymentStatus: {
            type: String,
            enum: ['paid', 'partial', 'unpaid'],
            required: [true, 'Payment status is required'],
            default: 'unpaid',
        },
    },
    {
        timestamps: true,
    }
);

// Export Sale Model
const Sale = mongoose.model('Sale', SaleSchema);

module.exports = Sale;
