// Entry point for AWS EC2 only.
// Vercel uses api/index.js and Hostless uses back_end/src/server.js; neither imports this file.
// On EC2 one Node process serves both the frontend pages and the API from the same address.
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import app from "../back_end/src/app.controller.js";
import { connectDB } from "../back_end/src/DB/connection.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Read .env from the project root or back_end/, whichever exists on the server
dotenv.config({
    path: [path.join(__dirname, "..", ".env"), path.join(__dirname, "..", "back_end", ".env")],
    quiet: true
});
const frontEndDir = path.join(__dirname, "..", "front_end");

const server = express();

// Frontend pages (index.html, contact.html, ...) come first so "/" shows the site
server.use(express.static(frontEndDir));

// Same API as everywhere else: /api/message/create, /message/create
server.use(app);

// A missing URI is a config mistake that won't fix itself, so stop right away.
// Any other DB error (network, Atlas down) keeps the server running and retries on each request.
if (!process.env.MONGOOSE_URI) {
    console.error("MONGOOSE_URI is not set. Add it to .env on the EC2 instance.");
    process.exit(1);
}

try {
    await connectDB();
} catch (error) {
    console.error("Initial DB connection error:", error.message);
}

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
    console.log(`AWS server is running on port ${PORT}`);
});
