
import express from "express";
import cors from "cors";
import messageRoute from "./modules/messages/message.controller.js";
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
    return res.status(200).json({
        message: "Student Club API is running successfully!"
    });
});
app.use('/message',messageRoute)

export default app;
