const express = require('express');
const { protect } = require('../middleware/auth');
const { getTransactions } = require('../controllers/transactionController');

const router = express.Router({ mergeParams: true });

router.use(protect);

router.get('/history', getTransactions);

module.exports = router;

