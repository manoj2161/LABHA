import mongoose from "mongoose";

// Check whether an ID is a valid MongoDB ObjectId
export const isValidId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

// Check whether an amount is a valid positive number
export const isValidAmount = (amount) => {
  return (
    amount !== undefined &&
    amount !== null &&
    amount !== "" &&
    Number.isFinite(Number(amount)) &&
    Number(amount) > 0
  );
};

// Check whether a transaction type is valid
export const isValidTransactionType = (type) => {
  return ["expense", "income", "transfer"].includes(type);
};

// Check whether a transaction date is valid
export const isValidTransactionDate = (date) => {
  return !date || !isNaN(new Date(date).getTime());
};
