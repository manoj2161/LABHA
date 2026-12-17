export const isValidRepaymentAmount = (amount) => {
  return (
    amount !== undefined &&
    amount !== null &&
    amount !== "" &&
    Number.isFinite(Number(amount)) &&
    Number(amount) > 0
  );
};

// Check whether repayment exceeds remaining balance
export const isValidRepaymentLimit = (amount, remainingAmount) => {
  return Number(amount) <= Number(remainingAmount);
};
