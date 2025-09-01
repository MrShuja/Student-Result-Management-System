import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // Use test database URI if in test environment
    const dbUri = process.env.NODE_ENV === 'test' 
      ? process.env.MONGODB_URI_TEST 
      : process.env.MONGODB_URI;
    
    const conn = await mongoose.connect(dbUri, {
      autoIndex: true, // Build indexes
      maxPoolSize: 10, // Maintain up to 10 socket connections
    });

    // Handle index errors
    mongoose.connection.on('error', (error) => {
      if (error.code === 11000) {
        console.log('Duplicate key error - cleaning up indexes...');
        // You might want to implement index cleanup logic here
      }
      console.error('MongoDB error:', error);
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

export default connectDB;