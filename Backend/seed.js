
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./model/User");

const seedUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB connected!");

        // Find existing test account
        const user = await User.findOne({
            email: "admin01@example.com"
        });

        if (!user) {
            console.log("User not found. Please signup first.");
            return;
        }

        // Promote existing account to admin
        user.role = "admin";
        await user.save();

        console.log("User role updated to admin successfully!");

        console.log({
            username: user.username,
            email: user.email,
            role: user.role
        });

    } catch (error) {
        console.error("Seed error:", error.message);
    } finally {
        await mongoose.disconnect();
        console.log("MongoDB disconnected.");
    }
};

seedUsers();
