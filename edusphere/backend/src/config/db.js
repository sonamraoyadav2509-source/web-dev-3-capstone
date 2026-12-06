
import mongoose from 'mongoose';
import dns from 'dns';

dns.setServers(['1.1.1.1', '8.8.8.8']);

export async function connectDB() {
  const uri = process.env.MONGO_URI?.trim();

  if (!uri) {
    throw new Error('MONGO_URI is missing');
  }

  // Safe debugging: password print nahi hoga
  const parsed = new URL(uri);

  console.log('MongoDB URI CHECK:', {
    protocol: parsed.protocol,
    hostname: parsed.hostname,
    username: parsed.username,
    database: parsed.pathname
  });

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 15000
    });

    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}
