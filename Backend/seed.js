
const mongoose = require("mongoose");
const User = require("./model/User");

const seedUsers = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/testdb");

        // Clear existing users (optional)
        await User.deleteMany({});

        // Insert dummy users
        await User.insertMany([
            {
                username: "admin",
                email: "admin@example.com",
                password: "123456",
                role: "admin"
            },
            {
                username: "john",
                email: "john@example.com",
                password: "123456",
                role: "cashier"
            },
            {
                username: "sarah",
                email: "sarah@example.com",
                password: "123456",
                role: "cashier"
            },
            {
                username: "david",
                email: "david@example.com",
                password: "123456",
                role: "cashier"
            },
            {
                username: "lisa",
                email: "lisa@example.com",
                password: "123456",
                role: "cashier"
            }
        ]);

        console.log("Dummy users seeded successfully!");

    } catch (error) {
        console.error(error);
    } finally {
        await mongoose.disconnect();
    }
};

module.exports = { seedUsers };
