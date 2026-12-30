//userController.js
const User = require("../model/User");

const createUser = async (req,res)=> {
  try{
    let {username,email,password,role} = req.body;

    if(!username || !email || password || !role){
      return res.status(500).json({
        message: 'all field are require !!!'
      })
    }
    const user = await User.create({username,email,password,role})

    return res.status(201).json({
      success: 'success',
      data: {
        user
      }
    })
  }catch(err){
    return res.status(500).json({
      status: 'fail',
      message: err.message
    })
  }
}

//find all users
const getAllUsers = async (req, res) => {
  try {
    //get all users from the database
    const users = await User.find();
    res.status(200).json(users); // status 200 means OK
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const findUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const updateUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User updated successfully",
            data: user
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};


module.exports = { getAllUsers, findUserById,updateUser,createUser };
