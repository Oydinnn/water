const Joi = require("joi");

// 🔹 register schema
const registerSchema = Joi.object({
  name: Joi.string().min(3).max(50).required(),
  phone: Joi.string().pattern(/^\+?[0-9]{9,15}$/).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

// 🔹 login schema
const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

module.exports = {
  registerSchema,
  loginSchema
};
