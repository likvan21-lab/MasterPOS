
const User = require('../model/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const safeUser = (user) => {
    return {
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
    };
};

const signUp = async (req, res) => {
    try {
        let { username, email, password, } = req.body;



        if (!username || !email || !password) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        password = await bcrypt.hash(password,12);

        const user = await User.create({
            username,
            email,
            password,

        });

        const payload = {
            id: user._id
        }

        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRE
            }
        );
        return res.status(201).json({
            status: 'success',
            data: {
                user: user,
                token: token
            }
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

const signIn = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required!'
            });
        }

        const user = await User.findOne({ email });

        const isMatch = bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const payload = {
            id: user._id
        }

        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRE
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
            message: err.message
        });
    }
};
const getMe = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      user: req.user,
    },
  });
};

module.exports = { signUp, signIn,getMe };
