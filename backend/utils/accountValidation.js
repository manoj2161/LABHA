export const isValidAccountType = (type) => {
  return ["cash", "bank", "upi", "wallet"].includes(type);
};

export const isValidAccountName = (name) => {
  return (
    typeof name === "string" &&
    name.trim().length >= 2 &&
    name.trim().length <= 50
  );
};

export const isValidOpeningBalance = (balance) => {
  return (
    balance !== undefined &&
    balance !== null &&
    balance !== "" &&
    Number.isFinite(Number(balance)) &&
    Number(balance) >= 0
  );
};
