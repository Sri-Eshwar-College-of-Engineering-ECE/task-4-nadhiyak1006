const User = require('../models/User');
const Transaction = require('../models/Transaction');

// Get all users (admin)
exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').populate('wallet');
    res.status(200).json({
      success: true,
      count: users.length,
      users
    });
  } catch (error) {
    next(error);
  }
};

// Get all transactions (admin)
exports.getAllTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find()
      .populate('sender', 'name email phone')
      .populate('receiver', 'name email phone')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: transactions.length,
      transactions
    });
  } catch (error) {
    next(error);
  }
};

