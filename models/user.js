const mongoose = require("mongoose");
const passport = require("passport");
const {Schema} = mongoose;
const passportLocalMongoose = require("passport-local-mongoose");
const userSchema = new Schema({
    email: {
        type: String,
        required: true
    }
});

userSchema.plugin(passportLocalMongoose.default);
module.exports = mongoose.model("User",userSchema);