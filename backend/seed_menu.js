const mongoose = require('mongoose');
const dotenv = require('dotenv');
const MenuItem = require('./models/MenuItem');
const connectDB = require('./config/db');

dotenv.config();

// Note: Map images based on the realistic images we created earlier
const menuItems = [
    { name: 'Masala Dosa', price: 60, category: 'Main Course', isAvailable: true, image: '/images/masala_dosa.png' },
    { name: 'Chicken Biryani', price: 80, category: 'Main Course', isAvailable: true, image: '/images/chicken_biryani.png' },
    { name: 'Veg Sandwich', price: 50, category: 'Snacks', isAvailable: true, image: '/images/veg_sandwich.png' },
    { name: 'Cold Coffee', price: 45, category: 'Beverages', isAvailable: true, image: '/images/cold_coffee.png' },
    // Some basic fallbacks without custom images
    { name: 'Samosa', price: 15, category: 'Snacks', isAvailable: true },
    { name: 'Paneer Butter Masala', price: 150, category: 'Main Course', isAvailable: true },
];

const seedDB = async () => {
    try {
        await connectDB();
        console.log('MongoDB Connected for Seeding');

        await MenuItem.deleteMany();
        console.log('Cleared existing menu items');

        await MenuItem.insertMany(menuItems);
        console.log('Inserted new menu items with images');

        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedDB();
