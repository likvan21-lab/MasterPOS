
const User = require('../model/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Return safe user information
const safeUser = (user) => {
    return {
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
    };
};

// SIGN UP
const signUp = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Validate required fields
        if (!username || !email || !password) {
            return res.status(400).json({
                status: 'fail',
                message: 'All fields are required'
            });
        }

        // Check existing email
        const existingUser = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (existingUser) {
            return res.status(409).json({
                status: 'fail',
                message: 'Email already exists'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create user (default role: cashier)
        const user = await User.create({
            username,
            email: email.toLowerCase().trim(),
            password: hashedPassword
        });

        // Generate JWT
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRE || '2h'
            }
        );

        return res.status(201).json({
            status: 'success',
            data: {
                user: safeUser(user),
                token: token
            }
        });

    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                status: 'fail',
                message: 'Email already exists'
            });
        }

        return res.status(500).json({
            status: 'fail',
            message: err.message
        });
    }
};

// SIGN IN
const signIn = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate required fields
        if (!email || !password) {
            return res.status(400).json({
                status: 'fail',
                message: 'Email and password are required'
            });
        }

        // Get user and include password hash
        const user = await User.findOne({
            email: email.toLowerCase().trim()
        }).select('+password');

        if (!user) {
            return res.status(401).json({
                status: 'fail',
                message: 'Invalid email or password'
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                status: 'fail',
                message: 'Invalid email or password'
            });
        }

        // Generate JWT
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRE || '2h'
            }
        );

        return res.status(200).json({
            status: 'success',
            data: {
                user: safeUser(user),
                token: token
            }
        });

    } catch (err) {
        return res.status(500).json({
            status: 'fail',
            message: err.message
        });
    }
};

// GET CURRENT USER
const getMe = (req, res) => {
    return res.status(200).json({
        status: 'success',
        data: {
            user: safeUser(req.user)
        }
    });
};

// EXPORT CONTROLLERS
module.exports = {
    signUp,
    signIn,
    getMe
};
