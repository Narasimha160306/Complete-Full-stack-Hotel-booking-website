const Hotel = require("../models/hotel.js");
const Review = require("../models/review.js");

module.exports.createReview = async (req, res) => {

    let { id } = req.params;
    let reviewData = new Review(req.body);
    reviewData.author = req.user._id;
    let hotelData = await Hotel.findById(id);
    hotelData.reviews.push(reviewData);
    await reviewData.save();
    await hotelData.save();

    req.flash("success","A Review was added successfully");
    res.redirect(`/hotels/${id}`);
}

module.exports.destroyReview = async (req, res) => {
    let { id, reviewId } = req.params;
    // Delete review_id review from reviews.
    await Review.findByIdAndDelete(reviewId);
    await Hotel.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    req.flash("success", "Review deleted successfully");
    res.redirect(`/hotels/${id}`);
}