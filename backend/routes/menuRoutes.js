const express = require('express');
const router = express.Router();
const {
    getMenuItems,
    getMenuItemById,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem
} = require('../controllers/menuController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public route for viewing menu
router.route('/').get(getMenuItems);
router.route('/:id').get(getMenuItemById);

// Protected routes (Admin only)
router.route('/')
    .post(protect, authorize('admin'), createMenuItem);

router.route('/:id')
    .put(protect, authorize('admin'), updateMenuItem)
    .delete(protect, authorize('admin'), deleteMenuItem);

module.exports = router;
