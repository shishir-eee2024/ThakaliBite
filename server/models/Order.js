const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
    name: String,
    price: Number,
    quantity: { type: Number, default: 1 }
  }],
  totalAmount: { type: Number, required: true },
  status: {
    type: String,
    enum: ['Pending', 'Accepted', 'Preparing', 'Ready', 'Completed', 'Rejected'],
    default: 'Pending'
  },
  tokenNumber: { type: Number },
  paymentMethod: { type: String, enum: ['Cash', 'Online'], default: 'Cash' },
  paymentStatus: { type: String, enum: ['Pending', 'Paid'], default: 'Pending' },
  scheduledPickup: { type: Date },
  estimatedTime: { type: Number, default: 15 }, // minutes
  feedback: { rating: Number, comment: String },
  couponCode: { type: String },
  discount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
