const mongoose = require('mongoose');

const purchaseItemSchema = mongoose.Schema(
  {
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
    },
    quantity: {
        type: Number,
        require: true,
            min:1
        },
    unitPrice: {
        type: Number,
        require: true,
    },
    totalPrice: {
        type: Number,
        required: true,
    },
  },{
    _id: false,
  }
);

const PurchaseSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    supplier:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Supplier",
        default: null,
    },
    invoiceNumber: {
        type: String,
        required: [true, "Invoice number is required"],
        unique: true,
    },
    purchaseDate: {
        type: Date,
        required: [true, "Purchase date is required"],
    },
    items: {
        type: [purchaseItemSchema],
        required: true,
    },
    totalCost: {
        type: Number,
        required: true,
    },
    paitdAmount: {
        type: Number,
        default: 0,
    },
    dueAmount: {
        type: Number,
        default: 0,
    },
    changeAmount: {
        type: Number,
        default: 0,
    },
}, {
    timestamps: true,
});

const Purchase = mongoose.model('Purchase', PurchaseSchema);
module.exports = Purchase;
