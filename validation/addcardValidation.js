const Joi = require("joi");

const validateCard = (card) => {
  const schema = Joi.object({
    url: Joi.string().min(5).required(),
    title: Joi.string().min(1).required().trim().max(30),
    price: Joi.string().required(),
  });
  return schema.validate(card);
};

module.exports = { validateCard };

