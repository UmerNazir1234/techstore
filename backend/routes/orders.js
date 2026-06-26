import express from 'express';
import { body, validationResult } from 'express-validator';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Customer from '../models/Customer.js';

const router = express.Router();

// Helper to decrease stock
async function decreaseStock(items) {
  for (const item of items) {
    if (!item.productId) continue;
    const product = await Product.findById(item.productId);
    if (product) {
      product.quantity = Math.max(0, product.quantity - (item.quantity || 0));
      await product.save();
    }
  }
}

// Helper to restore stock
async function increaseStock(items) {
  for (const item of items) {
    if (!item.productId) continue;
    const product = await Product.findById(item.productId);
    if (product) {
      product.quantity = product.quantity + (item.quantity || 0);
      await product.save();
    }
  }
}

// Helper to create or update customer record on order approval
async function updateOrCreateCustomer(order) {
  try {
    if (!order.customerName) return;

    // Find customer by email or phone if available
    let query = [];
    if (order.customerPhone) {
      query.push({ phone: order.customerPhone });
    }
    if (order.customerEmail) {
      query.push({ email: order.customerEmail });
    }

    let customer = null;
    if (query.length > 0) {
      customer = await Customer.findOne({ $or: query });
    }

    if (!customer) {
      // Fallback: search by name
      customer = await Customer.findOne({ name: order.customerName });
    }

    if (customer) {
      // Update existing customer stats
      customer.orderCount = (customer.orderCount || 0) + 1;
      customer.totalSpent = (customer.totalSpent || 0) + (order.total || 0);
      if (order.customerEmail && !customer.email) {
        customer.email = order.customerEmail;
      }
      if (order.customerPhone && !customer.phone) {
        customer.phone = order.customerPhone;
      }
      await customer.save();
    } else {
      // Create new customer record
      await Customer.create({
        name: order.customerName,
        email: order.customerEmail || '',
        phone: order.customerPhone || 'N/A',
        orderCount: 1,
        totalSpent: order.total || 0,
      });
    }
  } catch (err) {
    console.error('Error updating or creating customer profile:', err);
  }
}


// Create new order
router.post(
  '/',
  [
    body('orderNumber').notEmpty().withMessage('Order number is required'),
    body('customerName').notEmpty().withMessage('Customer name is required'),
    body('items').isArray().notEmpty().withMessage('Items are required'),
    body('subtotal').isFloat({ min: 0 }).withMessage('Invalid subtotal'),
    body('tax').isFloat({ min: 0 }).withMessage('Invalid tax'),
    body('total').isFloat({ min: 0 }).withMessage('Invalid total'),
    body('paymentMethod')
      .isIn(['cash', 'card', 'transfer'])
      .withMessage('Invalid payment method'),
  ],
  async (req, res, next) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array(),
        });
      }

      // Create order
      const order = await Order.create(req.body);

      // Decrease stock
      await decreaseStock(order.items);

      res.status(201).json({
        success: true,
        message: 'Order created successfully',
        order,
      });
    } catch (error) {
      next(error);
    }
  }
);

// Get all orders (for admin)
router.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status } = req.query;

    let filter = {};
    if (status) {
      filter.status = status;
    }

    const pageNum = parseInt(page, 10) || 1;
    const pageSize = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * pageSize;

    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(pageSize);

    const total = await Order.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: orders.length,
      total,
      pages: Math.ceil(total / pageSize),
      currentPage: pageNum,
      orders,
    });
  } catch (error) {
    next(error);
  }
});

// Approve pending order (admin)
router.patch('/:id/approve', async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    if (order.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: `Only pending orders can be approved. Current status: ${order.status}`,
      });
    }

    order.status = 'completed';
    order.updatedAt = new Date();
    await order.save();

    // Create or update customer record in database
    await updateOrCreateCustomer(order);

    res.status(200).json({
      success: true,
      message: 'Order approved successfully',
      order,
    });
  } catch (error) {
    next(error);
  }
});

// Reject pending order (admin)
router.patch('/:id/reject', async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    if (order.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: `Only pending orders can be rejected. Current status: ${order.status}`,
      });
    }

    order.status = 'cancelled';
    order.updatedAt = new Date();
    await order.save();

    // Restore stock
    await increaseStock(order.items);

    res.status(200).json({
      success: true,
      message: 'Order rejected successfully',
      order,
    });
  } catch (error) {
    next(error);
  }
});

// Get order by ID
router.get('/:id', async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    next(error);
  }
});

// Get order by order number
router.get('/by-number/:orderNumber', async (req, res, next) => {
  try {
    const order = await Order.findOne({ orderNumber: req.params.orderNumber });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    next(error);
  }
});

// Update order status (for admin)
router.put('/:id', async (req, res, next) => {
  try {
    const { status, paymentStatus, notes } = req.body;

    const updateData = {};
    if (status) updateData.status = status;
    if (paymentStatus) updateData['paymentInfo.status'] = paymentStatus;
    if (notes) updateData.notes = notes;

    const order = await Order.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Order updated successfully',
      order,
    });
  } catch (error) {
    next(error);
  }
});

// Delete order (for admin)
router.delete('/:id', async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Restore stock if the order wasn't already cancelled
    if (order.status !== 'cancelled') {
      await increaseStock(order.items);
    }

    await Order.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Order deleted successfully',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
