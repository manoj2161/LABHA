import Transaction from "../models/Transaction.js";
import Account from "../models/Account.js";

const getAccountBalance = async (accountId, userId) => {
  // Find the account
  const account = await Account.findOne({
    _id: accountId,
    user: userId,
  });

  if (!account) {
    throw new Error("Account not found");
  }

  // Calculate total income
  const income = await Transaction.aggregate([
    {
      $match: {
        user: userId,
        account: account._id,
        type: "income",
      },
    },
    {
      $group: {
        _id: null,
        total: { $sum: "$amount" },
      },
    },
  ]);

  // Calculate total expenses
  const expenses = await Transaction.aggregate([
    {
      $match: {
        user: userId,
        account: account._id,
        type: "expense",
      },
    },
    {
      $group: {
        _id: null,
        total: { $sum: "$amount" },
      },
    },
  ]);

  // Calculate transfers received
  const transfersIn = await Transaction.aggregate([
    {
      $match: {
        user: userId,
        toAccount: account._id,
        type: "transfer",
      },
    },
    {
      $group: {
        _id: null,
        total: { $sum: "$amount" },
      },
    },
  ]);

  // Calculate transfers sent
  const transfersOut = await Transaction.aggregate([
    {
      $match: {
        user: userId,
        account: account._id,
        type: "transfer",
      },
    },
    {
      $group: {
        _id: null,
        total: { $sum: "$amount" },
      },
    },
  ]);

  const totalIncome = income[0]?.total || 0;
  const totalExpenses = expenses[0]?.total || 0;
  const totalTransfersIn = transfersIn[0]?.total || 0;
  const totalTransfersOut = transfersOut[0]?.total || 0;

  const currentBalance =
    account.openingBalance +
    totalIncome -
    totalExpenses +
    totalTransfersIn -
    totalTransfersOut;

  return currentBalance;
};

export default getAccountBalance;
