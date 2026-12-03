const Joi = require('joi');

const Schema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().max(300).required(),
    image: Joi.string().allow("", null),
    price: Joi.number().min(0).required(),
    location: Joi.string().required(),
    country: Joi.string().required()
}).required();

module.exports = Schema;