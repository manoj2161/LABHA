import Transaction from "../models/Transaction.js";

// Calculate spending for a budget
const getBudgetSpending = async (budget, userId) => {
  try {
    const result = await Transaction.aggregate([
      {
        $match: {
          user: userId,
          type: "expense",
          category: budget.category,
          date: {
            $gte: budget.startDate,
            $lte: budget.endDate,
          },
        },
      },
      {
        $group: {
          _id: null,
          totalSpent: {
            $sum: "$amount",
          },
        },
      },
    ]);

    return result.length > 0 ? result[0].totalSpent : 0;
  } catch (error) {
    console.error("Calculating budget spending error:", error);
    throw error;
  }
};

export default getBudgetSpending;
