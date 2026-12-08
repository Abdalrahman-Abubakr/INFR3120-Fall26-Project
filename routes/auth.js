var express = require("express");
var router = express.Router();
const User = require("../models/User");

//registration form
router.get("/register", function (req, res) {
    res.render("register");
});

//Create new users in MongoDB Atlas
router.post("/register", async function (req, res, next) {
    try {
        const username = (req.body.username || "").trim();
        const email = (req.body.email || "").toLowerCase().trim();
        const password = req.body.password;

        // Prevents duplicate users using normalized values
        const existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if (existingUser) {
            return res.status(400).render("register", {
                error: "Username or email already exists.",
            });
        }

        const newUser = new User({ username, email, password });
        await newUser.save();

        res.redirect("/login");
    } catch (error) {
        next(error);
    }
});

//login form
router.get("/login", function (req, res) {
    res.render("login");
});

//Authenticate user and create session
router.post("/login", async function (req, res, next) {
    try {
        const email = (req.body.email || "").toLowerCase().trim();
        const password = req.body.password;

        //email + password matching
        const user = await User.findOne({ email });
        if (!user || user.password !== password) {
            return res.status(401).render("login", {
                error: "Invalid email or password.",
            });
        }

        // Save user to session 
        req.session.user = {
            id: user._id,
            username: user.username,
            email: user.email,
        };

        res.redirect("/");
    } catch (error) {
        next(error);
    }
});

//Destroy session and redirect to login
router.get("/logout", function (req, res, next) {
    req.session.destroy(function (err) {
        if (err) return next(err);
        res.redirect("/login");
    });
});

module.exports = router;