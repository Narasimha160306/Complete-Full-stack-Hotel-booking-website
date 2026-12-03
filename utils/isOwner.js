const Hotel = require("../models/hotel.js");
let isOwner = async (req, res ,next) => {
    const { id } = req.params;
    const hotel = await Hotel.findById(id);
    if(!res.locals.currUser || !res.locals.currUser._id.equals(hotel.owner._id)) {
        req.flash("error", "You don't have permission")
        return res.redirect(`/hotels/${id}`);
    }
    next();
}

module.exports = isOwner;