const mongoose = require('mongoose');

/**
 * Connect to MongoDB database
 */
const connectDB = async () => {
    try {
        // Set mongoose options
        mongoose.set('strictQuery', false);
        
        // Add connection options with longer timeout
        const conn = await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 30000, // 30 seconds timeout
            socketTimeoutMS: 45000,
            family: 4 // Use IPv4
        });

        console.log(`\n✅ MongoDB Connected: ${conn.connection.host}`);
        console.log(`📊 Database: ${conn.connection.name}\n`);
    } catch (error) {
        console.error(`\n❌ MongoDB Connection Error: ${error.message}`);
        console.log('\n⚠️  Could not connect to MongoDB Atlas!');
        console.log('\n🔍 Troubleshooting Steps:');
        console.log('  1. Go to MongoDB Atlas → Network Access');
        console.log('  2. Make sure 0.0.0.0/0 shows "Active" (green dot)');
        console.log('  3. Check .env file: MONGODB_URI is correct');
        console.log('  4. Password in .env: Civic%402026 (@ is encoded as %40)');
        console.log('  5. Check your internet connection\n');
        
        // Don't exit, allow server to run without DB
        console.log('⚠️  Server will run WITHOUT database connection\n');
        console.log('❌ Registration and Login will NOT work until MongoDB is connected!\n');
    }
};

module.exports = connectDB;
