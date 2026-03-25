const router = require('express').Router();
const Order = require('../models/Order');
const Coupon = require('../models/Coupon');
const MenuItem = require('../models/MenuItem');
const { protect, adminOnly } = require('../middleware/auth');

async function getNextToken() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const count = await Order.countDocuments({ createdAt: { $gte: today } });
  return count + 1;
}

// ── Static / non-param routes FIRST ──────────────────────────────────────────

// Place order
router.post('/', protect, async (req, res) => {
  try {
    const { items, paymentMethod, scheduledPickup, couponCode } = req.body;
    let totalAmount = 0;
    const orderItems = [];
    let estimatedTime = 0;

    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menuItemId);
      if (!menuItem || !menuItem.available)
        return res.status(400).json({ message: `${menuItem?.name || 'Item'} is not available` });
      totalAmount += menuItem.price * item.quantity;
      estimatedTime = Math.max(estimatedTime, menuItem.preparationTime);
      orderItems.push({ menuItem: menuItem._id, name: menuItem.name, price: menuItem.price, quantity: item.quantity });
    }

    let discount = 0;
    if (couponCode) {
      const coupon = await Coupon.findOne({ code: couponCode.toUpperCase(), active: true });
      if (coupon && (!coupon.expiresAt || coupon.expiresAt > new Date()) && coupon.usedCount < coupon.maxUses) {
        discount = Math.round((totalAmount * coupon.discountPercent) / 100);
        await Coupon.findByIdAndUpdate(coupon._id, { $inc: { usedCount: 1 } });
      }
    }

    const tokenNumber = await getNextToken();
    const order = await Order.create({
      user: req.user._id, items: orderItems,
      totalAmount: totalAmount - discount, discount, couponCode,
      paymentMethod, scheduledPickup, estimatedTime, tokenNumber
    });

    const populated = await order.populate('user', 'name email phone');
    req.io.to('admin').emit('new_order', populated);
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get my orders (user)
router.get('/my', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Queue info
router.get('/queue/info', protect, async (req, res) => {
  try {
    const activeOrders = await Order.countDocuments({ status: { $in: ['Accepted', 'Preparing'] } });
    res.json({ activeOrders, estimatedWait: activeOrders * 10 });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Validate coupon
router.post('/coupon/validate', protect, async (req, res) => {
  try {
    const { code } = req.body;
    const coupon = await Coupon.findOne({ code: code.toUpperCase(), active: true });
    if (!coupon || (coupon.expiresAt && coupon.expiresAt < new Date()) || coupon.usedCount >= coupon.maxUses)
      return res.status(400).json({ message: 'Invalid or expired coupon' });
    res.json({ discountPercent: coupon.discountPercent, code: coupon.code });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Get all coupons (admin)
router.get('/coupons', protect, adminOnly, async (req, res) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    res.json(coupons);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Create coupon (admin)
router.post('/coupons', protect, adminOnly, async (req, res) => {
  try {
    const coupon = await Coupon.create(req.body);
    res.status(201).json(coupon);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Toggle/update coupon (admin)
router.patch('/coupons/:id', protect, adminOnly, async (req, res) => {
  try {
    const coupon = await Coupon.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(coupon);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Get all orders (admin)
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const orders = await Order.find(filter).populate('user', 'name email phone').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── Param routes LAST ─────────────────────────────────────────────────────────

// Update order status (admin)
router.patch('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id, { status: req.body.status }, { new: true }
    ).populate('user', 'name email');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    req.io.to(`user_${order.user._id}`).emit('order_update', order);
    req.io.to('admin').emit('order_update', order);
    res.json(order);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Delete order (admin)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ message: 'Order deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Submit feedback (user)
router.patch('/:id/feedback', protect, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const order = await Order.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { feedback: { rating, comment } },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    for (const item of order.items) {
      const menuItem = await MenuItem.findById(item.menuItem);
      if (menuItem) {
        const newTotal = menuItem.totalRatings + 1;
        const newRating = ((menuItem.rating * menuItem.totalRatings) + rating) / newTotal;
        await MenuItem.findByIdAndUpdate(item.menuItem, { rating: newRating, totalRatings: newTotal });
      }
    }
    res.json(order);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
