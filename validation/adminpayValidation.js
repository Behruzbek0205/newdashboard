const Joi = require("joi");

const validationAdminPay = (adminpay) => {
  const schema = Joi.object({
    card_number: Joi.string()
      .pattern(/^[0-9]{16}$/)
      .required(),
    month: Joi.string()
      .pattern(/^(0[1-9]|1[0-2])[0-9]{2}$/)
      .required(),
    cvv: Joi.string()
      .pattern(/^[0-9]{3,4}$/)
      .required(),
  });
  return schema.validate(adminpay);
};
module.exports = { validationAdminPay };

