const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const errorMiddleware = require("./middleware/errorhandlingmiddleware");
const limiter = require("./middleware/ratelimitmiddleware");

const app = express();
app.set("trust proxy", 1);

const allowedOrigins = [
    "http://localhost:5173",
    "https://class-project-i4wc-three.vercel.app"
];

const corsOptions = {
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));
app.use(express.json());

// Database connect aana apram dhaan request ulla pogum
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        res.status(500).json({ success: false, message: "Database connection failed" });
    }
});

app.use(limiter);
app.use("/api/auth", limiter, authRoutes);
app.use("/api/user", limiter, userRoutes);
app.use(errorMiddleware);

app.get("/api/get", (req, res) => {
    res.status(200).json({ success: true, message: "ok sucess" });
});

if (process.env.NODE_ENV !== "production") {
    app.listen(5000, () => {
        console.log("server is running on port 5000");
    });
}

module.exports = app;