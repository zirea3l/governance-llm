
import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import chatRoutes from "./routes/chat.routes.js";
import datasetsRoutes from "./routes/datasets.routes.js";
import { logger } from "./middleware/logger.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";


dotenv.config();


//connect to mongo
connectDB()


const app = express();
const PORT = process.env.PORT || 8000;
const ORIGIN = process.env.ALLOWED_ORIGIN || "http://localhost:5173";

app.use(
    cors({
        origin: ORIGIN,
        credentials: true,
    })
);

app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));
app.use(logger);

//root route
app.get("/", (req, res) => {
    res.send("🚀 Welcome to IEGC Backend. Use /health, /chat, or /datasets.");
});

//health check
app.get("/health", (req, res) => {
    res.json({ ok: true, service: "IEGC backend", time: new Date().toISOString() });
});

//routes
app.use("/chat", chatRoutes);
app.use("/datasets", datasetsRoutes);

app.use(errorHandler);
//404 handler
/*app.use ((req, res, next) => {
    res.status(404).json({
        error: true,
        message: `Route ${req.originalUrl} not found`,
    });
});*/

//global error handler
/*app.use((err, req, res, next) => {
    console.error("❌ Error:", err);
    res.status(err.status || 500).json ({
        error: true,
        message: err.message || "Internal server error",
    });
});*/

app.listen(PORT, () => {
    console.log(`✅ IEGC backend running on http://127.0.0.1:${PORT}`);
});