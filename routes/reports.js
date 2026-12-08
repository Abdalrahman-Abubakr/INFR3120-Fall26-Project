var express = require("express");
var router = express.Router();

const Report = require("../models/Report");
const { requireAuth } = require("../middleware/auth");

// Display all lost and found reports
router.get("/", async function (req, res, next) {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });
    res.render("reports", { reports: reports });
  } catch (error) {
    next(error);
  }
});

// Protected: Form to report item
router.get("/add", requireAuth, function (req, res, next) {
  res.render("add-report");
});

// Protected: Handle report creation
router.post("/add", requireAuth, async function (req, res, next) {
  try {
    const newReport = new Report({
      itemName: req.body.title,
      category: req.body.category,
      description: req.body.description,
      location: req.body.location,
      date: req.body.date,
      reportType: req.body.type,
    });
    await newReport.save();
    res.redirect("/");
  } catch (error) {
    next(error);
  }
});

// Protected: Edit form
router.get("/edit/:id", requireAuth, async function (req, res, next) {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) {
      return res.status(404).render("error", { message: "Report not found" });
    }
    res.render("edit-report", { report: report });
  } catch (error) {
    next(error);
  }
});

// Protected: Update submission
router.post("/edit/:id", requireAuth, async function (req, res, next) {
  try {
    await Report.findByIdAndUpdate(req.params.id, {
      itemName: req.body.title,
      category: req.body.category,
      description: req.body.description,
      location: req.body.location,
      date: req.body.date,
      reportType: req.body.type,
      status: req.body.status,
    });
    res.redirect("/reports");
  } catch (error) {
    next(error);
  }
});

// Protected: Delete report
router.post("/delete/:id", requireAuth, async function (req, res, next) {
  try {
    await Report.findByIdAndDelete(req.params.id);
    res.redirect("/reports");
  } catch (error) {
    next(error);
  }
});

module.exports = router;
