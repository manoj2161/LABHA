const getTransactionBalanceImpact = (transaction, accountId) => {
  const amount = Number(transaction.amount);
  const account = accountId.toString();

  if (transaction.type === "income") {
    return transaction.account.toString() === account ? amount : 0;
  }

  if (transaction.type === "expense") {
    return transaction.account.toString() === account ? -amount : 0;
  }

  if (transaction.type === "transfer") {
    if (transaction.account.toString() === account) {
      return -amount;
    }

    if (transaction.toAccount.toString() === account) {
      return amount;
    }
  }

  return 0;
};

export default getTransactionBalanceImpact;
