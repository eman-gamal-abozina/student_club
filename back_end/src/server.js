
import dotenv from "dotenv";
import app from "./app.controller.js";
import { connectDB } from "./DB/connection.js";

dotenv.config();
await connectDB()
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

