var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
var session = require("express-session");

require('dotenv').config();
const connectDB = require('./config/db');
connectDB();

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
var reportsRouter = require("./routes/reports");

var authRouter = require("./routes/auth");

var app = express();

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// Configure Session support for authentication
app.use(session({
  secret: process.env.SESSION_SECRET || 'campusfind-secret-key-2026',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 day
}));

// Global user middleware for EJS templates (Member 2: Dynamic Navigation)
app.use(function (req, res, next) {
  // Makes the user object globally available to all views like header.ejs
  res.locals.user = req.user || (req.session ? req.session.user : null) || null;
  next();
});

app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use("/reports", reportsRouter);

app.use("/", authRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
