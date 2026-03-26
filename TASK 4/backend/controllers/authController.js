// Register User
const User = require('../models/User');
const Wallet = require('../models/Wallet');
const jwt = require('jsonwebtoken');
const { registerSchema } = require('../middleware/validation');

exports.register = async (req, res, next) => {
  try {
    // Validate input
    const { error } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { name, email, phone, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists with this email or phone' });
    }

    // Create user and wallet
    const user = await User.create({ name, email, phone, password });
    const wallet = await Wallet.create({ user: user._id });

    // Update user with wallet id
    user.wallet = wallet._id;
    await user.save();

    // Generate OTP (mock)
    const otp = Math.floor(100000 + Math.random() * 900000);
    console.log(`Mock OTP for ${phone}: ${otp}`); // In prod, send SMS

    res.status(201).json({
      success: true,
      message: 'User registered. Check console for mock OTP.',
      user: { id: user._id, name, email, phone }
    });
  } catch (error) {
    next(error);
  }
};

// Login User
exports.login = async (req, res, next) => {
  try {
    const { loginSchema } = require('../middleware/validation'); // Re-require for scope
    const { error } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.correctPassword(password, user.password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Mock OTP verification for 2FA
    const otp = Math.floor(100000 + Math.random() * 900000);
    console.log(`Mock OTP for login ${email}: ${otp}`);

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(200).json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email, isAdmin: user.isAdmin }
    });
  } catch (error) {
    next(error);
  }
};

