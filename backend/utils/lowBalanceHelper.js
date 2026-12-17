import Account from "../models/Account.js";
import getAccountBalances from "./accountBalance.js";

// Check whether an account balance is low
const checkLowBalance = async (accountId, userId, minimumBalance = 500) => {
  try {
    const account = await Account.findOne({
      _id: accountId,
      user: userId,
      isActive: true,
    }).lean();

    if (!account) {
      return null;
    }

    const accountsWithBalance = await getAccountBalances([account], userId);

    const currentBalance = accountsWithBalance[0].currentBalance;

    return {
      accountId: account._id,
      accountName: account.name,
      currentBalance,
      minimumBalance,
      isLowBalance: currentBalance < minimumBalance,
    };
  } catch (error) {
    console.error("Checking low balance error:", error);
    throw error;
  }
};

export default checkLowBalance;
