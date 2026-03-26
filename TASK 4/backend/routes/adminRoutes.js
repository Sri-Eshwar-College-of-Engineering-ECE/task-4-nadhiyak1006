const express = require('express');
const { protect, admin } = require('../middleware/auth');
const { getUsers, getAllTransactions } = require('../controllers/adminController');

const router = express.Router({ mergeParams: true });

router.use(protect, admin);

router.get('/users', getUsers);
router.get('/transactions', getAllTransactions);

module.exports = router;

