const Transaction = require('../models/Transaction');

// Get transaction history
exports.getTransactions = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const transactions = await Transaction.find({ sender: req.user.id })
      .populate('sender', 'name email')
      .populate('receiver', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Transaction.countDocuments({ sender: req.user.id });

    res.status(200).json({
      success: true,
      count: transactions.length,
      total,
      page,
      transactions
    });
  } catch (error) {
    next(error);
  }
};

