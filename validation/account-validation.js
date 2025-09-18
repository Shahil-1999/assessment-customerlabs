const Joi = require('joi');

exports.accountSchema = Joi.object({
  account_name: Joi.string().required(),
  website: Joi.string().optional(),
  created_by: Joi.number().integer().required(),
  updated_by: Joi.number().integer().required(),
});
