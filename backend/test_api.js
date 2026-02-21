const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const MenuItem = require('./models/MenuItem');
const connectDB = require('./config/db');

dotenv.config();

const testAPI = async () => {
    try {
        await connectDB();

        // Check if admin user exists
        const admin = await User.findOne({ role: 'admin' });
        if (!admin) {
            console.log('No admin user found!');
        } else {
            console.log('Admin user found:', admin.email);
            // Simulate the protect middleware
            const jwt = require('jsonwebtoken');
            const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '30d' });

            // Try to make a POST request internally
            const express = require('express');
            // Actually, we can just call the controller directly to simulate
            const menuController = require('./controllers/menuController');

            let resJson = {};
            let resStatus = 200;
            const req = {
                user: admin,
                body: {
                    name: 'Chicken fried rice',
                    price: 100,
                    category: 'Main Course',
                    isAvailable: true,
                    servings: 10,
                    image: 'https://example.com/image.png'
                }
            };
            const res = {
                status: (code) => { resStatus = code; return res; },
                json: (data) => { resJson = data; }
            };

            await menuController.createMenuItem(req, res);

            console.log('Create Result Status:', resStatus);
            console.log('Create Result JSON:', resJson);

            // Test GET
            const items = await MenuItem.find({});
            console.log('Menu Items in DB count:', items.length);
        }
        process.exit(0);
    } catch (error) {
        console.error('Test script crashed:', error);
        process.exit(1);
    }
};

testAPI();
