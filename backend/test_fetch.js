// test_fetch.js
const User = require('./models/User');
const connectDB = require('./config/db');
const jwt = require('jsonwebtoken');
require('dotenv').config();

async function run() {
    await connectDB();
    const admin = await User.findOne({ role: 'admin' });
    if (!admin) {
        console.log('No admin found');
        return process.exit();
    }
    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '30d' });

    try {
        const res = await fetch('http://localhost:5000/api/menu', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                name: 'Chicken fried rice',
                price: '100',
                category: 'Main Course',
                servings: '10',
                image: 'https://www.tilda.com/image.jpg'
            })
        });
        const data = await res.json();
        console.log('Save STATUS:', res.status, data);
    } catch (e) {
        console.log('Save ERROR:', e.message);
    }

    process.exit();
}
run();
