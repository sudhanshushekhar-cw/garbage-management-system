const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    
    // Better error messages
    if (error.message.includes('bad auth') || error.message.includes('Authentication failed')) {
      console.error('\n🔴 Authentication Failed!');
      console.error('Possible causes:');
      console.error('1. Wrong password in MONGODB_URI');
      console.error('2. User does not exist in MongoDB Atlas');
      console.error('3. Network access not configured');
      console.error('\n💡 Solutions:');
      console.error('1. Check MongoDB Atlas → Database Access → Verify user and password');
      console.error('2. Check MongoDB Atlas → Network Access → Add your IP (0.0.0.0/0 for dev)');
      console.error('3. Or use local MongoDB: mongodb://localhost:27017/garbage-management');
    }
    
    process.exit(1);
  }
};

module.exports = connectDB;

