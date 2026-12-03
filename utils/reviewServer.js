const Joi = require("joi");

const reviewValidation = Joi.object({
    rating: Joi.number().min(1).max(5).required(),
    content: Joi.string().required()
}).required();

module.exports = reviewValidation;