
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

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
        console.error("MongoDB Connection Error:", error.message); // Prints exact reason in terminal
        res.status(500).json({
            success: false,
            message: "Database connection failed",
            error: error.message
        });
    }
});

app.use(limiter);
app.use("/api/auth",  authRoutes);
app.use("/api/user",  userRoutes);
app.use("/api/tasks", taskRoutes);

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