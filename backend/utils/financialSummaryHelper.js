import Transaction from "../models/Transaction.js";

// Calculate financial summary
const getFinancialSummary = async (
  userId,
  startDate = null,
  endDate = null,
) => {
  try {
    const match = {
      user: userId,
      type: {
        $in: ["income", "expense"],
      },
    };

    if (startDate || endDate) {
      match.date = {};

      if (startDate) {
        match.date.$gte = new Date(startDate);
      }

      if (endDate) {
        match.date.$lte = new Date(endDate);
      }
    }

    const result = await Transaction.aggregate([
      {
        $match: match,
      },
      {
        $group: {
          _id: "$type",
          total: {
            $sum: "$amount",
          },
          count: {
            $sum: 1,
          },
        },
      },
    ]);

    const summary = {
      totalIncome: 0,
      totalExpenses: 0,
      netSavings: 0,
      transactionCount: 0,
    };

    result.forEach((item) => {
      if (item._id === "income") {
        summary.totalIncome = item.total;
      }

      if (item._id === "expense") {
        summary.totalExpenses = item.total;
      }

      summary.transactionCount += item.count;
    });

    summary.netSavings = summary.totalIncome - summary.totalExpenses;

    return summary;
  } catch (error) {
    console.error("Financial summary calculation error:", error);
    throw error;
  }
};

export default getFinancialSummary;
