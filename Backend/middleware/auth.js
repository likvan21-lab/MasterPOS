
const jwt = require('jsonwebtoken');
const User = require('../model/User');

const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                status: 'fail',
                message: 'No token provided'
            });
        }

        const token = authHeader.split(' ')[1];

        const decode = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decode.id).select('-password');

        if (!user) {
            return res.status(401).json({
                status: 'fail',
                message: 'User belonging to this token no longer exists'
            });
        }

        req.user = user;
        next();

    } catch (err) {
        return res.status(401).json({
            status: 'fail',
            message: 'Invalid or expired token'
        });
    }
};

const checkRole = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            status: 'fail',
            message: 'Authentication required'
        });
    }

    if (req.user.role !== 'admin') {
        return res.status(403).json({
            status: 'fail',
            message: 'You do not have permission here!'
        });
    }

    next();
};

module.exports = {
    protect,
    checkRole
};
