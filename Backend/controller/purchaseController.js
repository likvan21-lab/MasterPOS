const purchaseController = require('../controller/purchaseController');
const Purchase = require('../model/Purchase');
const Counter = require('../model/Counter');
const Product = require('../model/Product');

const createPurchase = async (req, res) => {
    try{
        const {user,supplier,paidAmount,items}=req.body;

        if(items.length === 0){
            return res.status(400).json({message: "Purchase items are required"});
        }


        let totalCost = 0;
        for(const item of items){

            if(item.quantity < 0){
                return res.status(400).json({message: "Quantity must be greater than 0"});
            }
            //get product details from database
            const product = await Product.findById(item.product);// pro 1
            item.totalPrice = item.quantity * product.costPrice;
            totalCost += item.totalPrice;
        }
        //generate invoice number
        const invoiceNumber = await Counter.genextSequence("purchase");
        invoiceNumber = `PUR-0000${invoiceNumber}`;

        let changeAmount = 0;
        let dueAmount = 0;
        if(paidAmount < totalCost){
            dueAmount = totalCost - paidAmount;
        }
        else{
            changeAmount = paidAmount - totalCost;
        }

        const purchase = await Purchase.create({
            user,
            supplier,
            invoiceNumber,
            purchaseDate: new Date(),
            items,
            totalCost,
            paidAmount,
            dueAmount,
            changeAmount
        });

        return res.status(201).json({message: "Purchase created successfully", purchase});

    }catch(err){
        return res.status(500).json({message: "Error creating purchase", error: err});
    }
}

const getAllPurchases = async (req, res) => {
    try{
        const purchases = await Purchase.find()
        .populate('user', 'username')
        .populate('supplier', 'businessName name phone address')
        .populate('items.product', 'name costPrice');

        return res.status(200).json({
            status: "success",
            message: "Purchases fetched successfully", purchases
        });
    }catch(err){
        return res.status(500).json({message: "Error fetching purchases", error: err});
    }

}

const getPurchase = async (req, res) => {
    try{
        const purchase = await Purchase.findById(req.params.id)
        .populate('user', 'username')
        .populate('supplier', 'businessName name phone address')
        .populate('items.product', 'name code costPrice imageUrl');
        return res.status(200).json({
            status: "success",
            data: {purchase}
        });
    }catch(err){
        return res.status(500).json({message: "Error fetching purchase", error: err});
    }
}

module.exports = {
    createPurchase,
    getAllPurchases,
    getPurchase
}