const express = require("express");
const Hotel = require("../models/hotel.js");
const asyncWrap = require("../utils/wrapAsync.js");
const { isloggedIn } = require("../utils/loggedIn.js");
const ServerHotelValidation = require("../utils/serverSideValidation.js");
const isOwner = require("../utils/isOwner.js");
const hotelController = require("../controllers/hotelController.js");
const router = express.Router({ mergeParams: true });

const {storage} = require("../cloudinaryConfig.js");
const multer  = require('multer');
const upload = multer({ storage });



router.route("/")
    .get(asyncWrap(hotelController.index))
    // .post(isloggedIn, ServerHotelValidation, asyncWrap(hotelController.createHotel))
    .post(upload.single("image"), (req, res) => {
        res.send(req.file);
    })


router.get("/new", isloggedIn, hotelController.renderNewForm);

router.route("/:id")
    .get(asyncWrap(hotelController.getHotelDetails))
    .patch(isloggedIn, isOwner, ServerHotelValidation, asyncWrap(hotelController.updateHotelDetails));

router.get("/:id/edit", isloggedIn, isOwner, asyncWrap(hotelController.editHotelForm));
router.delete("/:id/delete", isloggedIn, isOwner, asyncWrap(hotelController.destroyHotel));

module.exports = router;