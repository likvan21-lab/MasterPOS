const jwt = require ('jsonwebtoken');
const User = require('../model/User')

const protect = async (req,res,next)=>{

    try{
        const authHeader = req.headers.authorization;
    let token;
    if (authHeader && authHeader.startsWith("Bearer")) {
      token = authHeader.split(" ")[1];

      console.log(token);
    } else {
      return res.status(401).json({
        message: "No token provided",
      });
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);


    const user = await User.findById(decode.id).select('-password');
    if(!user) {
        return res.status(401).json({
            status: 'fail',
            message: 'The user belonging to this token no longer exist.',
        });
    }
     
    req.user =user;
    next();
    }catch(err){
        return res.status(500).json({
            status: 'fail',
            message: err.message
        })

    }

};

const checkRole = async(req,res,next) =>{
    try{
        if(req.user.role != 'admin'){
            return res.status(403).json({
                message: 'You dont have permission here !!!'
            })
        }
    }catch(err){
        return res.status(500).json({
            status: 'fail',
            message: err.message
        })
         
    }
}
module.exports = {protect,checkRole};