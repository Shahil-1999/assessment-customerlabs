// validations/member-validation.js
const Joi = require('joi');

const memberSchema = Joi.object({
  account_id: Joi.number().integer().required(),
  user_id: Joi.number().integer().required(),
  role_id: Joi.number().integer().required(),
});

module.exports = { memberSchema };
