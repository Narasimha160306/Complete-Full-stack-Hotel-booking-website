const Review = require("../models/review.js");


const isAuthor = async (req,res,next) => {
    let {id, reviewId} = req.params;
    const review = await Review.findById(reviewId);
    if(!review.author._id.equals(req.user._id)) {
        req.flash("error","You don't have access to delete this review.");
        return res.redirect(`/hotels/${id}`);
    }
    next();
}

module.exports = isAuthor;