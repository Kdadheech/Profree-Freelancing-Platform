const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Attempt local connection first
    await mongoose.connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 2000 // Fast fail
    });
    console.log(`✅ MongoDB Connected Locally`);
  } catch (error) {
    console.log('🔄 Local MongoDB not found. Spinning up a Virtual Database for you...');
    try {
        const { MongoMemoryServer } = require('mongodb-memory-server');
        const mongoServer = await MongoMemoryServer.create();
        const uri = mongoServer.getUri();
        await mongoose.connect(uri);
        console.log('🚀 Virtual MongoDB is READY. You can now Register and Login!');
        console.log('Note: Data will be reset when you stop the server.');
    } catch (memError) {
        console.error('❌ Failed to start Virtual MongoDB:', memError.message);
    }
  }
};

module.exports = connectDB;
