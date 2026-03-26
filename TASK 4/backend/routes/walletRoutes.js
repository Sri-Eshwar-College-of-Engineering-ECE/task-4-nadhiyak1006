const express = require('express');
const { protect } = require('../middleware/auth');
const { addMoney, sendMoney, getWallet } = require('../controllers/walletController');
const { walletSchema, sendMoneySchema } = require('../middleware/validation');

const router = express.Router({ mergeParams: true });

router.use(protect);

router.get('/', getWallet);
router.post('/add-money', addMoney);
router.post('/send-money', sendMoney);

module.exports = router;

