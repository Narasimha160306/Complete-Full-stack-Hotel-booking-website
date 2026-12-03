// Hotel validation middleware form server side using Joi.
const joiHotelValidation = require("./ServerSide.js");
const ExpressError = require("./ExpressError.js");
let ServerHotelValidation = (req, res, next) => {
    let { error } = joiHotelValidation.validate(req.body);
    if (error) {
        return next(new ExpressError(400, error.message));
    }
    next();
};

module.exports = ServerHotelValidation;