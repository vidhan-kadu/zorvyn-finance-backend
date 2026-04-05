const Transaction = require('../models/Transaction');


// @route   GET /api/dashboard/summary
// @access  Private (Admin, Analyst, Viewer)
exports.getDashboardSummary = async (req, res, next) => {
  try {
    // Total Income and Expense
    const totalAggregation = await Transaction.aggregate([
      {
        $group: {
          _id: '$type',
          totalAmount: { $sum: '$amount' }
        }
      }
    ]);

    let totalIncome = 0;
    let totalExpense = 0;

    totalAggregation.forEach(item => {
      if (item._id === 'income') totalIncome = item.totalAmount;
      if (item._id === 'expense') totalExpense = item.totalAmount;
    });

    const netBalance = totalIncome - totalExpense;

    // Category-wise totals for 'expense' only to see where money is going
    const categoryTotals = await Transaction.aggregate([
      { $match: { type: 'expense' } },
      {
        $group: {
          _id: '$category',
          totalAmount: { $sum: '$amount' }
        }
      },
      { $sort: { totalAmount: -1 } }
    ]);

    // Recent Activity (Last 5 transactions)
    const recentActivity = await Transaction.find().sort({ date: -1 }).limit(5);

    res.status(200).json({
      success: true,
      data: {
        totalIncome,
        totalExpense,
        netBalance,
        categoryTotals,
        recentActivity
      }
    });
  } catch (err) {
    next(err);
  }
};
