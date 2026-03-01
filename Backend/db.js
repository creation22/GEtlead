import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/leadfind";
        await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
        console.log(`✅ MongoDB Connected: ${mongoose.connection.host}`);
    } catch (error) {
        console.warn(`\n⚠️ MONGODB CONNECTION FAILED: ${error.message}`);
        console.warn(`⚠️ The backend is still running, but any database saves will fail/be ignored until you configure MONGO_URI in .env.\n`);
    }
};

export default connectDB;
