const express = require("express");
const router = express.Router({mergeParams: true});
const Hotel = require("../models/hotel.js");
const Review = require("../models/review.js");
const reviewValidation = require("../utils/reviewServer.js");
const asyncWrap = require("../utils/wrapAsync.js");
const { isloggedIn }  = require("../utils/loggedIn.js");
const ExpressError = require("../utils/ExpressError.js");



// review validation from server side using Joi.
let ServerReviewValidation = (req, res, next) => {
    let { error } = reviewValidation.validate(req.body);
    if (error) {
        return next(new ExpressError(400, error.message));
    }
    next();
}

router.post("/", isloggedIn , ServerReviewValidation, asyncWrap(async (req, res) => {

    let { id } = req.params;
    let reviewData = new Review(req.body);
    reviewData.author = req.user._id;
    let hotelData = await Hotel.findById(id);
    hotelData.reviews.push(reviewData);
    await reviewData.save();
    await hotelData.save();

    req.flash("success","A Review was added successfully");
    res.redirect(`/hotels/${id}`);
}));



router.delete("/:reviewId", isloggedIn ,asyncWrap(async (req, res) => {
    let { id, reviewId } = req.params;
    // Delete review_id review from reviews.
    await Review.findByIdAndDelete(reviewId);
    await Hotel.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    req.flash("success", "Review deleted successfully");
    res.redirect(`/hotels/${id}`);
}));


module.exports = router;