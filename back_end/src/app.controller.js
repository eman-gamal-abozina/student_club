import express from "express";
import cors from "cors";
import { connectDB } from "./DB/connection.js";
import messageRoute from "./modules/messages/message.controller.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

const ensureDB = async (_req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        return res.status(500).json({
            message: "Database connection failed",
            error: error.message
        });
    }
};

// Health check: says whether the API is up AND whether the database is reachable
app.get(["/", "/api"], async (_req, res) => {
    try {
        await connectDB();
        return res.status(200).json({
            message: "Student Club API is running successfully!",
            db: "connected"
        });
    } catch (error) {
        return res.status(503).json({
            message: "Student Club API is running, but the database is not connected",
            db: "disconnected",
            error: error.message
        });
    }
});

app.use(["/message", "/api/message"], ensureDB, messageRoute);

export default app;
