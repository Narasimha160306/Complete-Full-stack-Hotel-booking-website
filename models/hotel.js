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
        type: String,
        default: "https://images.unsplash.com/photo-1784871258626-6b805440c3dc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE1fEZ6bzN6dU9ITjZ3fHxlbnwwfHx8fHw%3D",
        set: (v) => v === "" ? "https://images.unsplash.com/photo-1784871258626-6b805440c3dc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE1fEZ6bzN6dU9ITjZ3fHxlbnwwfHx8fHw%3D" : v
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

