import mongoose from "mongoose";

const cached =
    globalThis.__mongooseCache ??
    (globalThis.__mongooseCache = { conn: null, promise: null });

export const connectDB = async () => {
    if (cached.conn && mongoose.connection.readyState === 1) {
        return cached.conn;
    }

    const uri = process.env.MONGOOSE_URI;
    if (!uri) {
        throw new Error("MONGOOSE_URI environment variable is not set");
    }

    if (!cached.promise) {
        cached.promise = mongoose
            .connect(uri, { bufferCommands: false })
            .then((connection) => {
                console.log("connected to DB successfully!");
                return connection;
            })
            .catch((error) => {
                cached.promise = null;
                console.error("failed to connect with DB:", error.message);
                throw error;
            });
    }

    cached.conn = await cached.promise;
    return cached.conn;
};
