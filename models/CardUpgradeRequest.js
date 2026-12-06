const mongoose = require('mongoose');

const CardUpgradeRequestSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  currentPlanId: {
    type: String,
    required: true
  },
  currentCardType: {
    type: String,
    required: true,
    maxlength: 80
  },
  targetPlanId: {
    type: String,
    required: true
  },
  targetCardType: {
    type: String,
    required: true,
    maxlength: 80
  },
  amount: {
    type: Number,
    required: true,
    min: 0.01
  },
  paymentWallet: {
    type: String,
    required: true
  },
  paymentReference: {
    type: String,
    required: true,
    trim: true,
    maxlength: 120
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
    index: true
  },
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewedAt: Date
}, {
  timestamps: true
});

CardUpgradeRequestSchema.index(
  { user: 1 },
  { unique: true, partialFilterExpression: { status: 'pending' } }
);

module.exports = mongoose.model('CardUpgradeRequest', CardUpgradeRequestSchema);
