

const dns = require("dns");

// Configure DNS BEFORE loading Mongoose
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 15000
        });

        console.log("MongoDB Connected Successfully!");

    } catch (error) {
        console.error("MongoDB Connection Failed:");
        console.error(error);
        process.exit(1);
    }
};

module.exports = connectDB;
