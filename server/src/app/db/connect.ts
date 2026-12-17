import mongoose from 'mongoose';
import config from '../../config';

let isConnected = false;
let connectionPromise: Promise<void> | null = null;

const connectDB = async (): Promise<void> => {
  if (isConnected) return;
  if (connectionPromise) return connectionPromise;

  if (!config.database_url) {
    throw new Error('Please define the DATABASE_URL environment variable in .env');
  }

  connectionPromise = mongoose
    .connect(config.database_url, {
      dbName: 'job-portal-db',
      serverSelectionTimeoutMS: 10000,
    })
    .then(() => {
      isConnected = true;
      console.log('MongoDB connected');
    })
    .catch((error) => {
      isConnected = false;
      console.error('MongoDB connection failed:', error);
      throw error;
    })
    .finally(() => {
      connectionPromise = null;
    });

  return connectionPromise;
};

mongoose.connection.on('disconnected', () => {
  isConnected = false;
});

export const disconnectDB = async (): Promise<void> => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  isConnected = false;
};

export default connectDB;
