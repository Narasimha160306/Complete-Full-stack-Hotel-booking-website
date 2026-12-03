const express = require("express");
const Hotel = require("../models/hotel.js");
const asyncWrap = require("../utils/wrapAsync.js");
const joiHotelValidation = require("../utils/ServerSide.js");
const ExpressError = require("../utils/ExpressError.js");
const { isloggedIn } = require("../utils/loggedIn.js");

const router = express.Router({ mergeParams: true });

// Hotel validation middleware form server side using Joi.
let ServerHotelValidation = (req, res, next) => {
    let { error } = joiHotelValidation.validate(req.body);
    if (error) {
        return next(new ExpressError(400, error.message));
    }
    next();
};


// Hotels routes.
//Get All Hotels.

router.get("/", asyncWrap(async (req, res) => {
    let allHotels = await Hotel.find();
    res.render("./EJS-routes/home.ejs", { allHotels });
}));


//GET a form to add a new Hotel.

router.get("/new", isloggedIn, (req, res) => {
    res.render("./EJS-routes/new.ejs");
});

// GET a particular Hotel information.

router.get("/:id", isloggedIn, asyncWrap(async (req, res) => {
    let { id } = req.params;
    let hotelInfo = await Hotel.findById(id).populate("reviews").populate("owner");
    if (!hotelInfo) {
        req.flash("error", "The hotel doesn't exists.");
        res.redirect("/hotels");
    } else {
        res.render("./EJS-routes/show.ejs", { hotelInfo });
    }
}));

// Adds a new hotel information from /hotel/new page in DB.

router.post("/", isloggedIn, ServerHotelValidation, asyncWrap(async (req, res, next) => {
    let newHotelInfo = new Hotel(req.body);
    newHotelInfo.owner = req.user._id;
    await newHotelInfo.save();
    req.flash("success", "New Hotel data was added successfully");
    res.redirect("/hotels");
}));

// GET a form to edit the details of particular hotel.

router.get("/:id/edit", isloggedIn, asyncWrap(async (req, res) => {
    let { id } = req.params;
    let hotelData = await Hotel.findById(id);
    if (!hotelData) {
        req.flash("error", "The hotel that you want to update doesn't exist");
        res.redirect("/hotels");
    } else {
        res.render("./EJS-routes/edit.ejs", { hotelData });
    }
}));

// Update the particular hotel information obtained from /hotel/:id/edit route.

router.patch("/:id", ServerHotelValidation, isloggedIn, asyncWrap(async (req, res) => {
    let { id } = req.params;
    let updatedHotelData = req.body;
    await Hotel.findByIdAndUpdate(id, { ...updatedHotelData }, { runValidators: true });
    req.flash("success", "hotel data was updated.");
    res.redirect(`/hotels/${id}`);
}));

// DELETE a particular hotel from DB.

router.delete("/:id/delete", isloggedIn, asyncWrap(async (req, res) => {
    let { id } = req.params;
    await Hotel.findByIdAndDelete(id);
    req.flash("success", "Hotel was deleted successfully");
    res.redirect("/hotels");
}));

module.exports = router;