const express = require("express");
const {
  getTransactions,
  getTransaction,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} = require("../controllers/transactionController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

// Protect all routes
router.use(protect);

router
  .route("/")
  .get(authorize("Admin", "Analyst"), getTransactions)
  .post(authorize("Admin"), createTransaction);

router
  .route("/:id")
  .get(authorize("Admin", "Analyst"), getTransaction)
  .put(authorize("Admin"), updateTransaction)
  .delete(authorize("Admin"), deleteTransaction);

module.exports = router;
