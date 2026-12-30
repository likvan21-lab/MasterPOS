
const mongoose = require('mongoose');

// Purchase Item Schema
const purchaseItemSchema = new mongoose.Schema(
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

// Purchase Schema
const PurchaseSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },

        supplier: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Supplier',
            default: null,
        },

        invoiceNumber: {
            type: String,
            required: [true, 'Invoice number is required'],
            unique: true,
            trim: true,
        },

        purchaseDate: {
            type: Date,
            required: [true, 'Purchase date is required'],
        },

        items: {
            type: [purchaseItemSchema],
            required: true,
            validate: {
                validator: (val) =>
                    Array.isArray(val) && val.length > 0,
                message: 'Purchase must have at least one item',
            },
        },

        totalCost: {
            type: Number,
            required: true,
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
            default: 'unpaid',
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

// Export Purchase Model
const Purchase = mongoose.model('Purchase', PurchaseSchema);

module.exports = Purchase;
