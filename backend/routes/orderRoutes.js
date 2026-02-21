const express = require('express');
const router = express.Router();
const {
    createOrder,
    getMyOrders,
    getAllOrders,
    updateOrderStatus
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Student routes
router.route('/').post(protect, authorize('student'), createOrder);
router.route('/myorders').get(protect, authorize('student'), getMyOrders);

// Admin routes
router.route('/').get(protect, authorize('admin'), getAllOrders);
router.route('/:id/status').put(protect, authorize('admin'), updateOrderStatus);

module.exports = router;
