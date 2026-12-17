import Transaction from "../models/Transaction.js";
import Settlement from "../models/Settlement.js";
import Repayment from "../models/Repayment.js";

const getAccountBalances = async (accounts, userId) => {
  const accountIds = accounts.map((account) => account._id);

  // Get regular transaction totals
  const results = await Transaction.aggregate([
    {
      $match: {
        user: userId,
        $or: [
          { account: { $in: accountIds } },
          { toAccount: { $in: accountIds } },
        ],
      },
    },
    {
      $project: {
        balances: [
          {
            account: "$account",
            income: {
              $cond: [{ $eq: ["$type", "income"] }, "$amount", 0],
            },
            expenses: {
              $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0],
            },
            transfersOut: {
              $cond: [{ $eq: ["$type", "transfer"] }, "$amount", 0],
            },
            transfersIn: 0,
          },
          {
            account: "$toAccount",
            income: 0,
            expenses: 0,
            transfersOut: 0,
            transfersIn: {
              $cond: [{ $eq: ["$type", "transfer"] }, "$amount", 0],
            },
          },
        ],
      },
    },
    { $unwind: "$balances" },
    { $match: { "balances.account": { $in: accountIds } } },
    {
      $group: {
        _id: "$balances.account",
        totalIncome: { $sum: "$balances.income" },
        totalExpenses: { $sum: "$balances.expenses" },
        totalTransfersOut: { $sum: "$balances.transfersOut" },
        totalTransfersIn: { $sum: "$balances.transfersIn" },
      },
    },
  ]);

  const balanceMap = new Map();

  results.forEach((result) => {
    balanceMap.set(result._id.toString(), result);
  });

  // Calculate regular account balances
  const regularBalances = accounts.map((account) => {
    const totals = balanceMap.get(account._id.toString()) || {
      totalIncome: 0,
      totalExpenses: 0,
      totalTransfersOut: 0,
      totalTransfersIn: 0,
    };

    const currentBalance =
      account.openingBalance +
      totals.totalIncome -
      totals.totalExpenses +
      totals.totalTransfersIn -
      totals.totalTransfersOut;

    return {
      ...account,
      currentBalance,
    };
  });

  // Get active settlements
  const settlements = await Settlement.find({
    user: userId,
    isActive: true,
    account: { $in: accountIds },
  });

  // Get repayments
  const repayments = await Repayment.find({
    user: userId,
    account: { $in: accountIds },
  });

  const settlementBalanceMap = new Map();

  accountIds.forEach((accountId) => {
    settlementBalanceMap.set(accountId.toString(), 0);
  });

  // Apply settlement amounts
  settlements.forEach((settlement) => {
    const accountId = settlement.account.toString();

    const amount =
      settlement.type === "lent" ? -settlement.amount : settlement.amount;

    settlementBalanceMap.set(
      accountId,
      settlementBalanceMap.get(accountId) + amount,
    );
  });

  // Apply repayment amounts
  for (const repayment of repayments) {
    const settlement = settlements.find(
      (item) => item._id.toString() === repayment.settlement.toString(),
    );

    if (!settlement) {
      continue;
    }

    const accountId = repayment.account.toString();

    const amount =
      settlement.type === "lent" ? repayment.amount : -repayment.amount;

    settlementBalanceMap.set(
      accountId,
      settlementBalanceMap.get(accountId) + amount,
    );
  }

  // Add settlement balances to regular balances
  return regularBalances.map((account) => ({
    ...account,
    currentBalance:
      account.currentBalance +
      (settlementBalanceMap.get(account._id.toString()) || 0),
  }));
};

export default getAccountBalances;
