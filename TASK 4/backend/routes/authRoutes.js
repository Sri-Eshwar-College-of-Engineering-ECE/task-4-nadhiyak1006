const express = require('express');
const { register, login } = require('../controllers/authController');
const { registerSchema, loginSchema } = require('../middleware/validation');
const { validateAgainstSchema } = require('../middleware/validateRequest'); // Will create validateRequest.js later if needed

const router = express.Router();

router.post('/register', register);
router.post('/login', login);

module.exports = router;

