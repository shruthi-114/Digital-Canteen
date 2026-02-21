const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private (Student)
exports.createOrder = async (req, res) => {
    try {
        const { items } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ message: 'No order items' });
        }

        // Calculate total amount based on current database prices (Security measure to prevent tampered prices from client)
        let totalAmount = 0;
        const processedItems = [];

        for (let currentItem of items) {
            const dbItem = await MenuItem.findById(currentItem.menuItemId);
            if (!dbItem) {
                return res.status(404).json({ message: `Item ${currentItem.menuItemId} not found` });
            }
            if (!dbItem.isAvailable) {
                return res.status(400).json({ message: `Item ${dbItem.name} is currently unavailable` });
            }
            if (dbItem.servings < currentItem.quantity) {
                return res.status(400).json({ message: `Not enough servings for ${dbItem.name}. Only ${dbItem.servings} left.` });
            }

            processedItems.push({
                menuItemId: dbItem._id,
                quantity: currentItem.quantity,
                price: dbItem.price,
            });

            totalAmount += dbItem.price * currentItem.quantity;

            // Decrease servings
            dbItem.servings -= currentItem.quantity;
            if (dbItem.servings <= 0) {
                dbItem.isAvailable = false;
            }
            await dbItem.save();
        }

        const order = await Order.create({
            userId: req.user._id,
            items: processedItems,
            totalAmount,
            paymentStatus: 'Success' // Simulated Success
        });

        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private (Student)
exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user._id }).populate('items.menuItemId', 'name price category');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all orders (Admin only)
// @route   GET /api/orders
// @access  Private (Admin)
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate('userId', 'name email').populate('items.menuItemId', 'name price');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private (Admin)
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;

        // Ensure valid status
        const validStatuses = ['Pending', 'Preparing', 'Ready', 'Completed'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        order.status = status;
        const updatedOrder = await order.save();

        res.json(updatedOrder);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
