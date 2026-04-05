const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: [true, "Please add an amount"],
    },
    type: {
      type: String,
      enum: ["income", "expense"],
      required: [true, "Please define type as income or expense"],
    },
    category: {
      type: String,
      required: [true, "Please add a category"],
    },
    date: {
      type: Date,
      default: Date.now,
      required: [true, "Please add a date"],
    },
    notes: {
      type: String,
      maxlength: [500, "Notes can not be more than 500 characters"],
    },
    createdBy: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

transactionSchema.index({ date: -1 });
transactionSchema.index({ category: 1 });
transactionSchema.index({ type: 1 });

module.exports = mongoose.model("Transaction", transactionSchema);
