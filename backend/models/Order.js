const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true,
        },
        items: [
            {
                menuItemId: {
                    type: mongoose.Schema.ObjectId,
                    ref: 'MenuItem',
                    required: true,
                },
                quantity: {
                    type: Number,
                    required: true,
                    default: 1,
                },
                price: { // Store historical price at the time of order
                    type: Number,
                    required: true,
                }
            },
        ],
        totalAmount: {
            type: Number,
            required: true,
            default: 0.0,
        },
        status: {
            type: String,
            required: true,
            enum: ['Pending', 'Preparing', 'Ready', 'Completed'],
            default: 'Pending',
        },
        paymentStatus: {
            type: String,
            required: true,
            enum: ['Pending', 'Success', 'Failed'],
            default: 'Success', // Initially simulating direct success for hackathon
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Order', orderSchema);
