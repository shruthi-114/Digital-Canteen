const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please add a menu item name'],
            trim: true,
        },
        price: {
            type: Number,
            required: [true, 'Please add a price'],
        },
        category: {
            type: String,
            required: [true, 'Please add a category'],
            default: 'Snacks',
        },
        isAvailable: {
            type: Boolean,
            default: true,
        },
        servings: {
            type: Number,
            required: true,
            default: 10,
        },
        image: {
            type: String,
            default: 'default-food.png'
        }
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('MenuItem', menuItemSchema);
