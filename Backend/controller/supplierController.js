const Supplier = require("../model/Supplier");

//get all
const getAllSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.find();

    return res.status(200).json({
      status: "success",
      data: {
        supplier,
      },
    });
  } catch (err) {
    return res.status(500).json({
      status: "fail",
      message: err.message,
    });
  }
};
//create
const createSupplier = async (req, res) => {
  try {
    const supplier = {};
    supplier.businessName = req.body.businessName;
    supplier.name = req.body.name;
    supplier.phone = req.body.phone;
    supplier.address = req.body.address;
    supplier.note = req.body.note;

    const created = await Supplier.create(supplier);

    return res.status(201).json({
      status: "success",
      data: created,
    });
  } catch (err) {
    res.status(500).json({
      status: "fail",
      message: err.message,
    });
  }
};

//update
const updateSupplier = async (req, res) => {
  try {
    const update = {};
    update.businessName = req.body.businessName;
    update.name = req.body.name;
    update.phone = req.body.phone;
    update.address = req.body.address;
    update.note = req.body.note;

    const supplier = await Supplier.findByIdAndUpdate(req.params.id, update, {
      returnDocument: "after",
      runValidators: true,
    });

    return res.status(200).json({
        status:'success',
        data: supplier
    })
  } catch (err) {
    return res.status(500).json({
        status: 'fail',
        message: err.message
    })
  }
};

//delete
const deleteSupplier = async(req,res) =>{
    try{

        //validate
        const findOne = await Supplier.findById(req.params.id);// object
        if(!findOne){
            return res.status(404).json({
                status: 'fail',
                message: 'supplier not found'
            })
        }


        const supplier = await Supplier.findByIdAndDelete(req.params.id);

        return res.status(200).json({   
            status: 'success',
            message: 'delete success'
        })
    }catch(err){
        return res.status(500).json({
            status: 'fail',
            message: err.message
        })
    }
}

module.exports = {getAllSupplier,createSupplier,updateSupplier,deleteSupplier}