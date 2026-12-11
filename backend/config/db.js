const mongoose = require("mongoose");

// cache connection across serverless calls so vercel reuses it
if (!global._mongooseCache) {
    global._mongooseCache = { conn: null, promise: null };
}

// connect to mongodb and reuse cached connection
const connectDB = async () => {
    const cached = global._mongooseCache;

    if (cached.conn) {
        return cached.conn;
    }

    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not set in environment variables");
    }

    // store pending connect promise to avoid duplicate connections
    if (!cached.promise) {
        cached.promise = mongoose.connect(process.env.MONGO_URI);
    }

    try {
        cached.conn = await cached.promise;

        return cached.conn;
    } catch (error) {
        cached.promise = null;
        throw error;
    }
};

module.exports = connectDB;
