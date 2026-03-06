const Joi = require("joi");

const validateProduct = (product) => {
  const schema = Joi.object({
    title: Joi.string().min(3).required().trim().max(30),
    image: Joi.string().required(),
    price: Joi.string().required(),
  });
  return schema.validate(product);
};

module.exports = { validateProduct };

