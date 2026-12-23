import Transaction from "../models/Transaction.js";
import Settlement from "../models/Settlement.js";
import Repayment from "../models/Repayment.js";

const getAccountBalances = async (
  accounts,
  userId,
  excludeTransactionId = null,
) => {
  const accountIds = accounts
    .filter((account) => account?._id)
    .map((account) => account._id);

  const matchConditions = {
    user: userId,
    $or: [{ account: { $in: accountIds } }, { toAccount: { $in: accountIds } }],
  };

  if (excludeTransactionId) {
    matchConditions._id = { $ne: excludeTransactionId };
  }

  // Get regular transaction totals
  const results = await Transaction.aggregate([
    {
      $match: matchConditions,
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
    if (result._id) {
      balanceMap.set(result._id.toString(), result);
    }
  });

  // Calculate account balances
  const accountBalances = accounts
    .filter((account) => account?._id)
    .map((account) => {
      const totals = balanceMap.get(account._id.toString()) || {
        totalIncome: 0,
        totalExpenses: 0,
        totalTransfersOut: 0,
        totalTransfersIn: 0,
      };

      const openingBalance = Number(account.openingBalance || 0);

      let currentBalance;

      if (account.type === "creditCard") {
        currentBalance =
          openingBalance +
          totals.totalExpenses +
          totals.totalTransfersOut -
          totals.totalIncome -
          totals.totalTransfersIn;
      } else {
        currentBalance =
          openingBalance +
          totals.totalIncome -
          totals.totalExpenses +
          totals.totalTransfersIn -
          totals.totalTransfersOut;
      }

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
    if (!settlement.account || !settlement._id) {
      return;
    }

    const accountId = settlement.account.toString();

    const amount =
      settlement.type === "lent"
        ? -Number(settlement.amount || 0)
        : Number(settlement.amount || 0);

    settlementBalanceMap.set(
      accountId,
      (settlementBalanceMap.get(accountId) || 0) + amount,
    );
  });

  // Apply repayment amounts safely
  for (const repayment of repayments) {
    if (!repayment.settlement || !repayment.account || !repayment._id) {
      console.warn("Skipping invalid repayment record:", repayment._id);
      continue;
    }

    const settlementId = repayment.settlement.toString();

    const settlement = settlements.find(
      (item) => item?._id && item._id.toString() === settlementId,
    );

    if (!settlement) {
      continue;
    }

    const accountId = repayment.account.toString();

    const amount =
      settlement.type === "lent"
        ? Number(repayment.amount || 0)
        : -Number(repayment.amount || 0);

    settlementBalanceMap.set(
      accountId,
      (settlementBalanceMap.get(accountId) || 0) + amount,
    );
  }

  // Apply settlement balances and calculate credit card details
  return accountBalances.map((account) => {
    const accountId = account?._id?.toString();

    if (!accountId) {
      console.error(
        "Invalid account found while calculating balances:",
        account,
      );
      return account;
    }

    const settlementAdjustment = settlementBalanceMap.get(accountId) || 0;

    const currentBalance =
      Number(account.currentBalance || 0) + settlementAdjustment;

    if (account.type === "creditCard") {
      const outstandingBalance = Math.max(0, currentBalance);

      const availableCredit =
        account.creditLimit == null
          ? null
          : Math.max(0, Number(account.creditLimit) - outstandingBalance);

      return {
        ...account,
        currentBalance,
        outstandingBalance,
        availableCredit,
      };
    }

    return {
      ...account,
      currentBalance,
    };
  });
};

export default getAccountBalances;
