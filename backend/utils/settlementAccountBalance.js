import Settlement from "../models/Settlement.js";
import Repayment from "../models/Repayment.js";

const getSettlementAccountBalances = async (accounts, userId) => {
  const accountIds = accounts.map((account) => account._id);

  // Find all active settlements belonging to the user
  const settlements = await Settlement.find({
    user: userId,
    isActive: true,
    account: { $in: accountIds },
  });

  // Find all repayments belonging to the user
  const repayments = await Repayment.find({
    user: userId,
    account: { $in: accountIds },
  });

  const balanceMap = new Map();

  // Initialize balances for all accounts
  accounts.forEach((account) => {
    balanceMap.set(account._id.toString(), 0);
  });

  // Apply initial settlement amounts
  settlements.forEach((settlement) => {
    const accountId = settlement.account.toString();

    const amount =
      settlement.type === "lent" ? -settlement.amount : settlement.amount;

    balanceMap.set(accountId, balanceMap.get(accountId) + amount);
  });

  // Apply repayment amounts
  for (const repayment of repayments) {
    const settlement = await Settlement.findOne({
      _id: repayment.settlement,
      user: userId,
    });

    if (!settlement) {
      continue;
    }

    const accountId = repayment.account.toString();

    const amount =
      settlement.type === "lent" ? repayment.amount : -repayment.amount;

    balanceMap.set(accountId, balanceMap.get(accountId) + amount);
  }

  return accounts.map((account) => ({
    ...account,
    settlementBalance: balanceMap.get(account._id.toString()) || 0,
  }));
};

export default getSettlementAccountBalances;
