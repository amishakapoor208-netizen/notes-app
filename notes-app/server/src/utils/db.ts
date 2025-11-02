import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        if (!process.env.MONGODB_URI) {
            console.warn('MONGODB_URI not provided in environment; skipping connection');
            return false;
        }
        await mongoose.connect(process.env.MONGODB_URI, {
            // mongoose 6+ removes these options but keep them defensive
        } as any);
        console.log('MongoDB connected successfully');
        return true;
    } catch (error) {
        console.error('MongoDB connection failed:', error);
        // don't exit; allow server to run and report health
        return false;
    }
};

export const isDbConnected = () => mongoose.connection.readyState === 1;

export default connectDB;