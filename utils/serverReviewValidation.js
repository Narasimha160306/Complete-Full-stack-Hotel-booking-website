// review validation from server side using Joi.
const ExpressError = require("./ExpressError.js");
const reviewValidation = require("./reviewServer.js");

let ServerReviewValidation = (req, res, next) => {
    let { error } = reviewValidation.validate(req.body);
    if (error) {
        return next(new ExpressError(400, error.message));
    }
    next();
}

module.exports = ServerReviewValidation;