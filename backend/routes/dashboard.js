import express from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Customer from '../models/Customer.js';
import Settings from '../models/Settings.js';

const router = express.Router();

function getLastNDays(n) {
  const days = [];
  for (let i = n - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    date.setHours(0, 0, 0, 0);
    days.push(date);
  }
  return days;
}

function formatDayLabel(date) {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function toDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// GET /api/admin/dashboard - aggregated stats for admin dashboard
router.get('/', async (req, res, next) => {
  try {
    // Only approved (completed) orders count toward revenue and sales stats
    const approvedFilter = { status: 'completed' };
    const pendingFilter = { status: 'pending' };

    const trendStart = new Date();
    trendStart.setDate(trendStart.getDate() - 6);
    trendStart.setHours(0, 0, 0, 0);

    const [
      revenueResult,
      orderCount,
      productCount,
      stockResult,
      lowStockCount,
      customerCount,
      trendOrders,
      topProductsRaw,
      recentOrders,
      pendingOrders,
      pendingCount,
    ] = await Promise.all([
      Order.aggregate([
        { $match: approvedFilter },
        { $group: { _id: null, total: { $sum: '$total' } } },
      ]),
      Order.countDocuments(approvedFilter),
      Product.countDocuments({ isActive: true }),
      Product.aggregate([
        { $match: { isActive: true } },
        { $group: { _id: null, totalStock: { $sum: '$quantity' } } },
      ]),
      Product.countDocuments({ isActive: true, quantity: { $lt: 20 } }),
      Customer.countDocuments(),
      Order.find({
        ...approvedFilter,
        createdAt: { $gte: trendStart },
      }).select('total createdAt'),
      Order.aggregate([
        { $match: approvedFilter },
        { $unwind: '$items' },
        {
          $group: {
            _id: '$items.productName',
            sales: { $sum: '$items.quantity' },
            revenue: { $sum: '$items.total' },
          },
        },
        { $sort: { revenue: -1 } },
        { $limit: 5 },
      ]),
      Order.find(approvedFilter)
        .sort({ createdAt: -1 })
        .limit(5)
        .select('orderNumber customerName total status createdAt'),
      Order.find(pendingFilter)
        .sort({ createdAt: -1 })
        .limit(10)
        .select('orderNumber customerName total status createdAt'),
      Order.countDocuments(pendingFilter),
    ]);

    const totalRevenue = revenueResult[0]?.total || 0;
    const totalStock = stockResult[0]?.totalStock || 0;

    const salesTrend = getLastNDays(7).map((date) => {
      const key = toDateKey(date);
      const dayOrders = trendOrders.filter(
        (order) => toDateKey(new Date(order.createdAt)) === key
      );
      return {
        date: formatDayLabel(date),
        sales: dayOrders.reduce((sum, order) => sum + order.total, 0),
        orders: dayOrders.length,
      };
    });

    const topProducts = topProductsRaw.map((p) => ({
      name: p._id,
      sales: p.sales,
      revenue: p.revenue,
    }));

    const shopSettings = await Settings.findOne().select('currency').lean();
    const currency = shopSettings?.currency || 'USD';

    // Compare last 7 days vs previous 7 days for trend percentages
    const now = new Date();
    const sevenDaysAgo = new Date(now);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    sevenDaysAgo.setHours(0, 0, 0, 0);
    const fourteenDaysAgo = new Date(now);
    fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 14);
    fourteenDaysAgo.setHours(0, 0, 0, 0);

    const [currentPeriod, previousPeriod] = await Promise.all([
      Order.aggregate([
        {
          $match: {
            ...approvedFilter,
            createdAt: { $gte: sevenDaysAgo },
          },
        },
        {
          $group: {
            _id: null,
            revenue: { $sum: '$total' },
            orders: { $sum: 1 },
          },
        },
      ]),
      Order.aggregate([
        {
          $match: {
            ...approvedFilter,
            createdAt: { $gte: fourteenDaysAgo, $lt: sevenDaysAgo },
          },
        },
        {
          $group: {
            _id: null,
            revenue: { $sum: '$total' },
            orders: { $sum: 1 },
          },
        },
      ]),
    ]);

    const currentRevenue = currentPeriod[0]?.revenue || 0;
    const previousRevenue = previousPeriod[0]?.revenue || 0;
    const currentOrders = currentPeriod[0]?.orders || 0;
    const previousOrders = previousPeriod[0]?.orders || 0;

    const calcChange = (current, previous) => {
      if (previous === 0) return current > 0 ? 100 : 0;
      return Math.round(((current - previous) / previous) * 1000) / 10;
    };

    res.status(200).json({
      success: true,
      stats: {
        totalRevenue,
        totalOrders: orderCount,
        totalProducts: productCount,
        totalStock,
        lowStockCount,
        totalCustomers: customerCount,
        pendingOrders: pendingCount,
        revenueChange: calcChange(currentRevenue, previousRevenue),
        ordersChange: calcChange(currentOrders, previousOrders),
      },
      salesTrend,
      topProducts,
      recentOrders,
      pendingOrdersList: pendingOrders,
      currency,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
