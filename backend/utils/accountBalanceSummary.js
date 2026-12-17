import Account from "../models/Account.js";
import getAccountBalances from "./accountBalance.js";

// Calculate total balance across active accounts
const getAccountBalanceSummary = async (userId) => {
  try {
    const accounts = await Account.find({
      user: userId,
      isActive: true,
    }).lean();

    const accountsWithBalance = await getAccountBalances(accounts, userId);

    const totalBalance = accountsWithBalance.reduce(
      (total, account) => total + account.currentBalance,
      0,
    );

    return {
      accountCount: accountsWithBalance.length,
      totalBalance,
      accounts: accountsWithBalance,
    };
  } catch (error) {
    console.error("Calculating account balance summary error:", error);
    throw error;
  }
};

export default getAccountBalanceSummary;
