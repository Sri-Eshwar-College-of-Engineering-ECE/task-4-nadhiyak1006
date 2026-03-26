const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().max(50).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().pattern(/^\\d{10}$/).required(),
  password: Joi.string().min(6).required()
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const walletSchema = Joi.object({
  amount: Joi.number().min(0.01).required()
});

const sendMoneySchema = Joi.object({
  phone: Joi.string().pattern(/^\\d{10}$/).required(),
  amount: Joi.number().min(0.01).required()
});

module.exports = {
  registerSchema,
  loginSchema,
  walletSchema,
  sendMoneySchema
};
