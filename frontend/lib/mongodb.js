import mongoose from 'mongoose';

export const connectMongoDB = async () => {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error("MONGODB_URI is not set. Copy .env.example to .env and fill it in.");
    }
    try {
        await mongoose.connect(uri);
        console.log("Connected to MongoDB");
    } catch (err) {
        console.log("Error connecting to db :", err);
    }
}
