const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');
const User = require('../models/User');
const { walletSchema, sendMoneySchema } = require('../middleware/validation');

// Add money to wallet (simulate payment)
exports.addMoney = async (req, res, next) => {
  try {
    const { error } = walletSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { amount } = req.body;
    const userId = req.user.id;

    // Simulate payment processing
    const paymentRef = 'PAY' + Date.now();
    const isSuccess = Math.random() > 0.05; // 95% success rate for demo

    if (!isSuccess) {
      return res.status(400).json({ error: 'Payment failed. Try again.' });
    }

    // Update wallet
    const wallet = await Wallet.findOneAndUpdate(
      { user: userId },
      { $inc: { balance: amount } },
      { new: true, runValidators: true }
    ).populate('user', 'name email');

    // Create transaction
    await Transaction.create({
      sender: userId,
      amount,
      type: 'add-money',
      status: 'success',
      reference: paymentRef
    });

    res.status(200).json({
      success: true,
      message: 'Money added successfully',
      wallet: { balance: wallet.balance },
      transactionRef: paymentRef
    });
  } catch (error) {
    next(error);
  }
};

// Send money to another user
exports.sendMoney = async (req, res, next) => {
  try {
    const { error } = sendMoneySchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { phone, amount } = req.body;
    const senderId = req.user.id;

    const senderWallet = await Wallet.findOne({ user: senderId });
    if (senderWallet.balance < amount) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    const receiver = await User.findOne({ phone });
    if (!receiver) {
      return res.status(400).json({ error: 'Receiver not found' });
    }

    const receiverWallet = await Wallet.findOne({ user: receiver._id });

    // Transaction atomicity simulation (use session in prod)
    await Wallet.findOneAndUpdate(
      { user: senderId },
      { $inc: { balance: -amount } }
    );
    await Wallet.findOneAndUpdate(
      { user: receiver._id },
      { $inc: { balance: amount } }
    );

    const transaction = await Transaction.create({
      sender: senderId,
      receiver: receiver._id,
      amount,
      type: 'send-money',
      status: 'success',
      reference: 'SEND' + Date.now()
    });

    res.status(200).json({
      success: true,
      message: 'Money sent successfully',
      transaction
    });
  } catch (error) {
    next(error);
  }
};

// Get wallet balance
exports.getWallet = async (req, res, next) => {
  try {
    const wallet = await Wallet.findOne({ user: req.user.id });
    res.status(200).json({
      success: true,
      balance: wallet.balance
    });
  } catch (error) {
    next(error);
  }
};

