const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

dotenv.config();

const app = express();
// strip trailing slashes so CLIENT_URL matches browser Origin headers
const envOrigins = (process.env.CLIENT_URL || "").split(",").map((s) => s.trim().replace(/\/+$/, "")).filter(Boolean);
const allowedOrigins = [...new Set(["http://localhost:5173", ...envOrigins])];

app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin.replace(/\/+$/, ""))) {
                callback(null, true);
            } else {
                callback(null, false);
            }
        },
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
        optionsSuccessStatus: 204,
    }),
);
app.use(express.json());

// connect db for each serverless request
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        next(error);
    }
});

// route
app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Listify API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.use(notFound);
app.use(errorHandler);

// local run only; vercel imports the app
if (require.main === module) {
    const port = process.env.PORT || 5000;

    connectDB()
        .then(() => {
            app.listen(port, () => console.log(`Server running on port ${port}`));
        })
        .catch((err) => {
            console.error("Database connection failed:", err.message);
            process.exit(1);
        });
}

module.exports = app;
