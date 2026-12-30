
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    role: {
        type: String,
        enum: ["admin", "cashier"],
        default: "cashier"
    }
}, {
    timestamps: true
});

const User = mongoose.model('User', userSchema);

module.exports = User;


//we have
/*
create()	Create a new user
insertMany()	Insert multiple users
find()	Find all users or matching users
findOne()	Find the first matching user
findById()	Find user by MongoDB _id
findByIdAndUpdate()	Find and update a user by ID
findOneAndUpdate()	Find and update a user by condition
updateOne()	Update one matching user
updateMany()	Update multiple matching users
findByIdAndDelete()	Find and delete user by ID
findOneAndDelete()	Find and delete one matching user
deleteOne()	Delete one matching user
deleteMany()	Delete multiple matching users
countDocuments()	Count matching users
exists()	Check whether a matching user exists
*/
