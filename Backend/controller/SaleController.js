// 1. Load models and counter helper
const Sale = require("../model/Sale");
const Product = require("../model/Product");
const Customer = require("../model/Customer");
const { getNextSequence } = require("./counterController");

// 2. Create a new sale
const createSale = async (req, res) => {
  try {
    // 1. Read input
    const { customer, paidAmount, items } = req.body; // walk in customer

    // 3. Verify customer if provided
    if (customer) {
      const existingCustomer = await Customer.findById(customer);
      if (!existingCustomer) {
        return res.status(404).json({
          status: "fail",
          message: "Customer not found",
        });
      }
    }

    // 4. Validate every product and compute totals

    const checkedItems = [];
    let totalCost = 0;

    for (const item of items) {
      const product = await Product.findById(item.product); //item.product = productId
      if (!product) {
        return res.status(404).json({
          status: "fail",
          message: "Product not found",
        });
      }

      if (product.currentStock < item.quantity) {
        return res.status(400).json({
          status: "fail",
          message: `Not enough stock for ${product.name}`,
        });
      }

      const unitPrice = product.salePrice;
      const totalPrice = unitPrice * item.quantity;

      checkedItems.push({
        productDoc: product,
        product: product._id,
        quantity: item.quantity,
        unitPrice,
        totalPrice,
      });

      totalCost += totalPrice;
    }

    // 5. Work out payment details
    const paid = Number(paidAmount) || 0;
    let dueAmount = 0;
    let changeAmount = 0;
    let paymentStatus = "paid";

    if (paid >= totalCost) {
      changeAmount = paid - totalCost;
      dueAmount = 0;
      paymentStatus = "paid";
    } else {
      if (!customer) {
        return res.status(400).json({
          status: "fail",
          message: "Customer must be selected when payment is less than total",
        });
      }
      changeAmount = 0;
      dueAmount = totalCost - paid;
      paymentStatus = paid === 0 ? "unpaid" : "partial";
    }

    // 6. Get next atomic invoice number
    const nextSeq = await getNextSequence("invoice");
    const invoiceNumber = "INV-" + String(nextSeq).padStart(5, "0");

    // 7. Reduce product stock
    for (const checkedItem of checkedItems) {
      checkedItem.productDoc.currentStock -= checkedItem.quantity;
      await checkedItem.productDoc.save();
    }

    // 8. Save Sale document
    const sale = await Sale.create({
      user: req.user._id,
      customer: customer || null,
      invoiceNumber,
      items: checkedItems.map((item) => ({
        product: item.product,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        totalPrice: item.totalPrice,
      })),
      totalCost,
      paidAmount: paid,
      dueAmount,
      changeAmount,
      paymentStatus,
    });

    // 9. Populate details for response
    const populatedSale = await Sale.findById(sale._id)
      .populate("customer", "name phone")
      .populate("items.product", "name code");

    // 10. Send response
    res.status(201).json({
      status: "success",
      data: {
        sale: populatedSale,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const getAllSales = async (req, res) => {
  try {
    const sales = await Sale.find();

    return res.status(201).json({
      status: "success",
      data: {
        sales,
      },
    });
  } catch (err) {
    return res.status(500).json({
      status: "fail",
      message: err.message,
    });
  }
};

const getSale = async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id)
      .populate("user", "username email")
      .populate("customer", "name phone address")
      .populate("items.product", "name code imageUrl salePrice");


    return res.status(201).json({
      status: "success",
      data: {
        sale,
      },
    });
  } catch (err) {
    return res.status(500).json({
      status: "fail",
      message: err.message,
    });
  }
};

module.exports = {createSale,getAllSales,getSale};