const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  receiver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: function() { return this.type !== 'add-money'; }
  },
  receiverPhone: {
    type: String,
    sparse: true
  },
  amount: {
    type: Number,
    required: true,
    min: [0.01, 'Amount must be greater than 0']
  },
  type: {
    type: String,
    enum: ['add-money', 'send-money', 'payment'],
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'success', 'failed'],
    default: 'pending'
  },
  reference: {
    type: String,
    default: 'N/A'
  }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);

