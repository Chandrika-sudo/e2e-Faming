import mongoose from 'mongoose';
import { fallbackOperations } from './fallbackDb.js';
const originalModel = mongoose.model;
mongoose.model = function (name, schema, collection) {
  const model = originalModel.call(mongoose, name, schema, collection);

  const methodsToPatch = [
    'find',
    'findOne',
    'findById',
    'create',
    'findByIdAndUpdate',
    'findOneAndUpdate',
    'findByIdAndDelete'
  ];

  methodsToPatch.forEach(method => {
    const originalMethod = model[method];
    model[method] = function (...args) {
      if (mongoose.connection.readyState === 1) {
        return originalMethod.apply(this, args);
      } else {
        return fallbackOperations[method](name, ...args);
      }
    };
  });

  return model;
};

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri || uri.includes('sampleUser') || uri.includes('cluster0')) {
      console.warn('WARNING: MongoDB URI is using the placeholder. Please configure your actual MongoDB Atlas connection string in your environment variables.');
    }
    
    const connectionUri = (!uri || uri.includes('sampleUser')) ? 'mongodb://localhost:27017/farmconnect' : uri;
    
    await mongoose.connect(connectionUri, {
      serverSelectionTimeoutMS: 2000, // lower timeout to trigger fallback quickly if offline
    });
    console.log(' MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    console.log('Running backend with high-fidelity, self-healing local JSON-file fallback database.');
  }
};

export default connectDB;
