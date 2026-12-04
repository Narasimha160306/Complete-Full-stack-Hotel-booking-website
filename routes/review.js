const express = require("express");
const router = express.Router({mergeParams: true});
const ServerReviewValidation = require("../utils/serverReviewValidation.js");
const asyncWrap = require("../utils/wrapAsync.js");
const { isloggedIn }  = require("../utils/loggedIn.js");
const isAuthor = require("../utils/isAuthor.js");

const reviewController = require("../controllers/reviewController.js");

router.post("/", isloggedIn , ServerReviewValidation, asyncWrap(reviewController.createReview));

router.delete("/:reviewId", isloggedIn ,isAuthor,asyncWrap(reviewController.destroyReview));

module.exports = router;