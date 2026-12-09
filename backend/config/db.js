const mongoose = require("mongoose");

let isConnected = false;

const connectDB = async () => {
    if (isConnected) return;
    const db = await mongoose.connect(process.env.MONGODB_URI, {
        dbName: "mern_stack"
    });
    isConnected = db.connections[0].readyState;
    console.log("MongoDB connected");
};

module.exports = connectDB;
