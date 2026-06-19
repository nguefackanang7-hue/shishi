import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoServer: MongoMemoryServer | null = null;

export const connectDB = async (): Promise<void> => {
    try {
        let dbUrl = process.env.MONGODB_URI;

        if (!dbUrl) {
            console.log('>>> MONGODB_URI not found. Initializing in-memory MongoDB server...');
            mongoServer = await MongoMemoryServer.create();
            dbUrl = mongoServer.getUri();
            console.log(`>>> In-memory MongoDB server running at: ${dbUrl}`);
        }

        await mongoose.connect(dbUrl);
        console.log(`>>> MongoDB connected successfully to ${mongoServer ? 'in-memory database' : 'configured database'}`);
    } catch (error) {
        console.error('>>> Database connection error:', error);
        process.exit(1);
    }
};

export const disconnectDB = async (): Promise<void> => {
    try {
        await mongoose.disconnect();
        if (mongoServer) {
            await mongoServer.stop();
        }
        console.log('>>> MongoDB disconnected successfully');
    } catch (error) {
        console.error('>>> Database disconnection error:', error);
    }
};
