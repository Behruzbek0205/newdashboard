const Joi = require("joi");

const validateAddress = (address) => {
  const schema = Joi.object({
    title: Joi.string().min(3).required().trim().max(30),
    full_address: Joi.string().min(3).required().trim().max(60),
    phone_number: Joi.string().pattern(/^\+998\d{9}$/),
  });
  return schema.validate(address);
};

module.exports = { validateAddress };

