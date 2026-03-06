const Joi = require("joi");

const validateUser = (user) => {
  const schema = Joi.object({
    username: Joi.string().min(3).required().trim().max(30),
    email: Joi.string().email().required(),
    password: Joi.string()
      .min(3)
      .max(30)
      .required()
      .pattern(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/,
      ),
    url: Joi.string().min(5).required(),
    // liked_id: Joi.number().required(),
  });
  return schema.validate(user);
};

module.exports = { validateUser };

