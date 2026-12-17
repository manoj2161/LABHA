export const isValidDate = (date) => {
  if (!date) {
    return false;
  }

  return !isNaN(new Date(date).getTime());
};

// Check whether the end date is on or after the start date
export const isValidDateRange = (startDate, endDate) => {
  if (!isValidDate(startDate) || !isValidDate(endDate)) {
    return false;
  }

  return new Date(endDate) >= new Date(startDate);
};
