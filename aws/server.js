// Entry point for AWS EC2 only.
// Vercel uses api/index.js and Hostless uses back_end/src/server.js; neither imports this file.
// On EC2 one Node process serves both the frontend pages and the API from the same address.
import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import app from "../back_end/src/app.controller.js";
import { connectDB } from "../back_end/src/DB/connection.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontEndDir = path.join(__dirname, "..", "front_end");

const server = express();

// Frontend pages (index.html, contact.html, ...) come first so "/" shows the site
server.use(express.static(frontEndDir));

// Same API as everywhere else: /api/message/create, /message/create
server.use(app);

try {
    await connectDB();
} catch (error) {
    console.error("Initial DB connection error:", error.message);
}

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
    console.log(`AWS server is running on port ${PORT}`);
});
