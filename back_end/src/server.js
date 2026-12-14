import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import app from "./app.controller.js";
import { connectDB } from "./DB/connection.js";

// Read .env from the project root or back_end/, whichever folder the command is run from
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({
    path: [path.join(__dirname, "..", "..", ".env"), path.join(__dirname, "..", ".env")],
    quiet: true
});

// A missing URI is a config mistake that won't fix itself, so stop right away.
// Any other DB error (network, Atlas down) keeps the server running and retries on each request.
if (!process.env.MONGOOSE_URI) {
    console.error("MONGOOSE_URI is not set. Add it to .env or the host's environment variables.");
    process.exit(1);
}

try {
    await connectDB();
} catch (error) {
    console.error("Initial DB connection error:", error.message);
}

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
