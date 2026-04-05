const express = require("express");
const { getDashboardSummary } = require("../controllers/dashboardController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

// Viewers, Analysts, and Admins can access Dashboard metrics
router
  .route("/summary")
  .get(protect, authorize("Viewer", "Analyst", "Admin"), getDashboardSummary);

module.exports = router;
