const mongoose = require('mongoose');
const dotenv = require('dotenv');
const MenuItem = require('./models/MenuItem');
const Order = require('./models/Order');
const connectDB = require('./config/db');

dotenv.config();

const clearDB = async () => {
    try {
        await connectDB();
        console.log('MongoDB Connected for Clearing Data');

        await MenuItem.deleteMany();
        console.log('Cleared existing menu items');

        await Order.deleteMany();
        console.log('Cleared existing orders');

        process.exit();
    } catch (error) {
        console.error('Error clearing data:', error);
        process.exit(1);
    }
};

clearDB();
