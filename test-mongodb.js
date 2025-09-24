const mongoose = require('mongoose');
require('dotenv').config();

async function testConnection() {
  try {
    console.log('Testing MongoDB connection...');
    console.log('Connection string:', process.env.MONGODB_URI || 'mongodb://localhost:27017/scalable-api');
    
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/scalable-api', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ MongoDB connected successfully!');
    console.log('Database:', mongoose.connection.db.databaseName);
    console.log('Host:', mongoose.connection.host);
    console.log('Port:', mongoose.connection.port);
    
    // Test creating a simple document
    const testCollection = mongoose.connection.db.collection('test');
    await testCollection.insertOne({ test: 'connection', timestamp: new Date() });
    console.log('✅ Test document created successfully!');
    
    // Clean up test document
    await testCollection.deleteOne({ test: 'connection' });
    console.log('✅ Test document cleaned up!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ MongoDB connection failed:');
    console.error('Error:', error.message);
    console.error('Code:', error.code);
    console.error('CodeName:', error.codeName);
    
    if (error.code === 8000) {
      console.log('\n🔧 Authentication Error Solutions:');
      console.log('1. Check username and password in connection string');
      console.log('2. Create database user in MongoDB Atlas');
      console.log('3. Whitelist your IP address in MongoDB Atlas');
      console.log('4. Use local MongoDB: mongodb://localhost:27017/scalable-api');
    }
    
    process.exit(1);
  }
}

testConnection();
