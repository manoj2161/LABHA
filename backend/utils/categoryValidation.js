export const isValidCategoryType = (type) => {
  return ["expense", "income"].includes(type);
};

export const isValidCategoryName = (name) => {
  return (
    typeof name === "string" &&
    name.trim().length >= 2 &&
    name.trim().length <= 50
  );
};
