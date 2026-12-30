const mongoose = require("mongoose");

const saleItemSchema = mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    quantity: {
      type: Number,
      require: true,
      min: 1,
    },
    unitPrice: {
      type: Number,
      require: true,
    },
    totalPrice: {
      type: Number,
      required: true,
    },
  },
  {
    _id: false,
  },
);

const SaleSchema = mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    require: true,
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    default: null,
  },
  invoiceNumber: {
    type: String,
    required: [true, "Invoice number is required"],
    unique: true,
  },
  items: {
    type: [saleItemSchema], //[{1},{2},{3}]
    required: [true, "Sale items are required"],
    validate: {
      validator: (val) => Array.isArray(val) && val.length > 0,
      message: "Sale must have at least one item",
    },
  },
  totalCost: {
    type: Number,
    required: [true, "Total cost is required"],
  },
  // 3.6 Amount paid by the customer
  paidAmount: {
    type: Number,
    default: 0,
  },
  // 3.7 Amount still owed by the customer (if paid less than totalCost)
  dueAmount: {
    type: Number,
    default: 0,
  },
  // 3.8 Change returned to the customer (if paid more than totalCost)
  changeAmount: {
    type: Number,
    default: 0,
  },
  // 3.9 Payment status (paid, partial, or unpaid)
  paymentStatus: {
    type: String,
    enum: ["paid", "partial", "unpaid"],
    required: [true, "Payment status is required"],
  },
},{
    timestamps: true
});

const Sale = mongoose.model('Sale',SaleSchema);
module.exports = Sale;
