const Hotel = require("../models/hotel.js");


module.exports.index = async (req, res) => {
    let allHotels = await Hotel.find();
    res.render("./EJS-routes/home.ejs", { allHotels });
};


module.exports.renderNewForm = (req, res) => {
    res.render("./EJS-routes/new.ejs");
}

module.exports.getHotelDetails = async (req, res) => {
    let { id } = req.params;
    let hotelInfo = await Hotel.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author"
            }
        }).populate("owner");

    if (!hotelInfo) {
        req.flash("error", "The hotel doesn't exists.");
        res.redirect("/hotels");
    } else {
        res.render("./EJS-routes/show.ejs", { hotelInfo });
    }
}

module.exports.createHotel = async (req, res, next) => {
    let newHotelInfo = new Hotel(req.body);
    const url = req.file.path;
    const filename = req.file.filename;
    newHotelInfo.image = { url, filename };
    newHotelInfo.owner = req.user._id;
    await newHotelInfo.save();
    req.flash("success", "New Hotel data was added successfully");
    res.redirect("/hotels");
}

module.exports.editHotelForm = async (req, res) => {
    let { id } = req.params;
    let hotelData = await Hotel.findById(id);
    if (!hotelData) {
        req.flash("error", "The hotel that you want to update doesn't exist");
        res.redirect("/hotels");
    } else {
        res.render("./EJS-routes/edit.ejs", { hotelData });
    }
}

module.exports.updateHotelDetails = async (req, res) => {
    let { id } = req.params;

    let updatedHotelData = req.body;

    let newHotelData = await Hotel.findByIdAndUpdate(id, { ...updatedHotelData });

    if (typeof req.file !== "undefined") {
        const url = req.file.path;
        const filename = req.file.filename;
        newHotelData.image = { url, filename };
        await newHotelData.save();
    }

    req.flash("success", "hotel data was updated.");
    res.redirect(`/hotels/${id}`);
}

module.exports.destroyHotel = async (req, res) => {
    let { id } = req.params;
    await Hotel.findByIdAndDelete(id);
    req.flash("success", "Hotel was deleted successfully");
    res.redirect("/hotels");
}