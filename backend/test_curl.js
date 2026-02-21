// test_curl.js
const axios = require('axios');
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
        // Test POST (Create Menu Item)
        const res1 = await axios.post('http://localhost:5000/api/menu', {
            name: 'Chicken fried rice',
            price: '100',
            category: 'Main Course',
            servings: '10',
            image: 'https://www.tilda.com/image.jpg'
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        console.log('Save SUCCESS:', res1.data);
    } catch (e) {
        console.log('Save ERROR:', e.response ? e.response.data : e.message);
    }

    // Try deleting an item (like their Masala dosa if it exists)
    try {
        const res2 = await axios.delete('http://localhost:5000/api/menu/wrong-id-syntax', {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log('Delete SUCCESS:', res2.data);
    } catch (e) {
        console.log('Delete ERROR:', e.response ? e.response.data : e.message);
    }

    process.exit();
}
run();
