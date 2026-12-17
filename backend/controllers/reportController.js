import Transaction from "../models/Transaction.js";

// Get income and expense summary
export const getFinancialSummary = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const match = {
      user: req.user._id,
      type: { $in: ["income", "expense"] },
    };

    if (startDate || endDate) {
      match.date = {};

      if (startDate) {
        match.date.$gte = new Date(startDate);
      }

      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        match.date.$lte = end;
      }
    }

    const summary = await Transaction.aggregate([
      { $match: match },
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" },
          count: { $sum: 1 },
        },
      },
    ]);

    const totalIncome =
      summary.find((item) => item._id === "income")?.total || 0;

    const totalExpenses =
      summary.find((item) => item._id === "expense")?.total || 0;

    res.status(200).json({
      success: true,
      summary: {
        totalIncome,
        totalExpenses,
        netSavings: totalIncome - totalExpenses,
        transactionCount: summary.reduce(
          (total, item) => total + item.count,
          0,
        ),
      },
    });
  } catch (error) {
    console.error("Financial summary error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while generating financial summary",
    });
  }
};

// Get category-wise expense breakdown
export const getCategoryBreakdown = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const match = {
      user: req.user._id,
      type: "expense",
    };

    if (startDate || endDate) {
      match.date = {};

      if (startDate) {
        match.date.$gte = new Date(startDate);
      }

      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        match.date.$lte = end;
      }
    }

    const breakdown = await Transaction.aggregate([
      { $match: match },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
          count: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: "categories",
          localField: "_id",
          foreignField: "_id",
          as: "category",
        },
      },
      { $unwind: "$category" },
      {
        $project: {
          _id: 1,
          categoryName: "$category.name",
          total: 1,
          count: 1,
        },
      },
      { $sort: { total: -1 } },
    ]);

    res.status(200).json({
      success: true,
      breakdown,
    });
  } catch (error) {
    console.error("Category breakdown error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while generating category breakdown",
    });
  }
};

// Get monthly income and expense report
export const getMonthlyReport = async (req, res) => {
  try {
    const { year } = req.query;

    const selectedYear = year ? Number(year) : new Date().getFullYear();

    if (
      !Number.isInteger(selectedYear) ||
      selectedYear < 2000 ||
      selectedYear > 2100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid report year",
      });
    }

    const report = await Transaction.aggregate([
      {
        $match: {
          user: req.user._id,
          type: { $in: ["income", "expense"] },
          date: {
            $gte: new Date(`${selectedYear}-01-01T00:00:00.000Z`),
            $lt: new Date(`${selectedYear + 1}-01-01T00:00:00.000Z`),
          },
        },
      },
      {
        $group: {
          _id: {
            month: { $month: "$date" },
            type: "$type",
          },
          total: { $sum: "$amount" },
          count: { $sum: 1 },
        },
      },
      { $sort: { "_id.month": 1 } },
    ]);

    res.status(200).json({
      success: true,
      year: selectedYear,
      report,
    });
  } catch (error) {
    console.error("Monthly report error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while generating monthly report",
    });
  }
};
