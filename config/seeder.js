const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Complaint = require('../models/Complaint');

// Load env vars
dotenv.config();

// Connect to DB
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

// Sample data
const users = [
    {
        name: 'Admin User',
        email: 'admin@civic.com',
        password: 'admin123',
        role: 'admin',
        phone: '9876543210',
        address: 'Admin Office, City Center'
    },
    {
        name: 'John Worker',
        email: 'worker@civic.com',
        password: 'worker123',
        role: 'worker',
        phone: '9876543211',
        address: 'Worker Colony, District 1'
    },
    {
        name: 'Jane Citizen',
        email: 'citizen@civic.com',
        password: 'citizen123',
        role: 'citizen',
        phone: '9876543212',
        address: 'Citizen Street, Area 5'
    }
];

// Import data
const importData = async () => {
    try {
        await User.deleteMany();
        await Complaint.deleteMany();

        const createdUsers = await User.create(users);
        console.log('\n✅ Test users created successfully!');
        console.log('📊 Total users:', createdUsers.length);
        console.log('\n🔐 Login Credentials:');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('Admin:   admin@civic.com / admin123');
        console.log('Worker:  worker@civic.com / worker123');
        console.log('Citizen: citizen@civic.com / citizen123');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
        process.exit();
    } catch (error) {
        console.error('❌ Error importing data:', error);
        process.exit(1);
    }
};

// Delete data
const deleteData = async () => {
    try {
        await User.deleteMany();
        await Complaint.deleteMany();
        console.log('Data Destroyed Successfully!');
        process.exit();
    } catch (error) {
        console.error('Error deleting data:', error);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    deleteData();
} else {
    // Default: import data
    importData();
}
