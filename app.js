if(process.env.NODE_ENV != "production") {
    require('dotenv').config()
    console.log(process.env.NAME);
}


const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const methodOverride = require('method-override');
const ejsMate = require("ejs-mate");

const session = require("express-session");

const hotelRouter = require("./routes/hotel.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

const flash = require("connect-flash");

const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const port = 8080;

// To find ejs templates.

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

app.engine("ejs", ejsMate);

// session management.
let sessionOptions = {
    secret: "mysupersecretcode",
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true
    }
};

// middlewares.
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "/public")));

app.use(methodOverride('_method'));

app.use(session(sessionOptions));
app.use(flash());

// Authentication/ Authorization middlewares.
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// to create flash-messages.
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next(); // triggers non-error handling middlewares.
});


// Express Routers.
app.use("/", userRouter);
app.use("/hotels", hotelRouter);
app.use("/hotels/:id/review", reviewRouter);

// router exception handling.
app.all("/*splat", (req, res, next) => {
    next(new ExpressError(404, "Page Not Found!"));
});

// Error handling middleware.
app.use((err, req, res, next) => {
    let { status = 500, message = "Something went wrong!" } = err;
    res.status(status).render("./EJS-routes/error.ejs", { err });
});

// Logic to connect backend + database.
main()
    .then(res => {
        console.log("Connection was successful")
    })
    .catch(err => {
        console.log(err)
    });
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/hotel');
}

app.get("/", (req, res) => {
    res.send("This is home page");
});

app.listen(port, () => {
    console.log("server is on...");
});