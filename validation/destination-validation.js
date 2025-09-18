const Joi = require('joi');

exports.destinationSchema = Joi.object({
  url: Joi.string().uri().required(),
  http_method: Joi.string().valid('POST', 'GET', 'PUT', 'DELETE').required(),
  headers: Joi.object().required(),
  account_id: Joi.number().integer().required(),
});
