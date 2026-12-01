
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "API working successfully"
    });
});

app.listen(5001, () => {
    console.log("Server is running on port 5001");
});

