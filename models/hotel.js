const mongoose = require("mongoose");
const Review = require("./review.js");

const {Schema} = mongoose;

const hotelSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true,
        maxLength: 300
    },
    image: {
        url: String,
        filepath: String
    },
    price: {
        type: Number,
        required: true,
        min: [0, "Number should be positive"]
    },
    location: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true
    },
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review"
        }
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User"
    }
});

hotelSchema.post("findOneAndDelete", async (deletedHotelData) => {
    await Review.deleteMany({_id : {$in : deletedHotelData.reviews}});
})

const Hotel = mongoose.model("Hotel", hotelSchema);

module.exports = Hotel;

