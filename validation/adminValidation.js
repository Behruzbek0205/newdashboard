const Joi = require("joi");

const validateAdmin = (admin) => {
  const schema = Joi.object({
    firstname: Joi.string().min(3).required().trim().max(30),
    lastname: Joi.string().min(3).required().trim().max(30),
    email_address: Joi.string().email().required(),
    password: Joi.string()
      .min(3)
      .max(30)
      .required()
      .pattern(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/,
      ),
    phone_number: Joi.string().pattern(/^\+998\d{9}$/),
    url: Joi.string().min(5).required(),
  });
  return schema.validate(admin);
};

module.exports = { validateAdmin };

