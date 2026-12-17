const allowedCurrencies = ["INR", "USD", "EUR", "GBP", "CAD", "AUD"];

const allowedThemes = ["light", "dark", "system"];

const allowedNotificationKeys = [
  "budgetWarnings",
  "lowBalance",
  "dailySummary",
  "repaymentReminders",
  "recurringPayments",
];

// Get user settings
export const getSettings = async (req, res) => {
  try {
    const user = req.user;

    return res.status(200).json({
      success: true,
      settings: user.settings,
    });
  } catch (error) {
    console.error("Fetching settings error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching settings",
    });
  }
};

// Update user settings
export const updateSettings = async (req, res) => {
  try {
    const user = req.user;

    const { currency, theme, notifications } = req.body;

    // Validate currency
    if (currency !== undefined) {
      if (!allowedCurrencies.includes(currency)) {
        return res.status(400).json({
          success: false,
          message: "Unsupported currency",
        });
      }

      user.settings.currency = currency;
    }

    // Validate theme
    if (theme !== undefined) {
      if (!allowedThemes.includes(theme)) {
        return res.status(400).json({
          success: false,
          message: "Theme must be light, dark, or system",
        });
      }

      user.settings.theme = theme;
    }

    // Validate notification preferences
    if (notifications !== undefined) {
      if (
        typeof notifications !== "object" ||
        notifications === null ||
        Array.isArray(notifications)
      ) {
        return res.status(400).json({
          success: false,
          message: "Notifications must be an object",
        });
      }

      const notificationKeys = Object.keys(notifications);

      // Prevent unsupported notification settings
      const invalidKeys = notificationKeys.filter(
        (key) => !allowedNotificationKeys.includes(key),
      );

      if (invalidKeys.length > 0) {
        return res.status(400).json({
          success: false,
          message: `Invalid notification settings: ${invalidKeys.join(", ")}`,
        });
      }

      // Validate notification values
      for (const key of notificationKeys) {
        if (typeof notifications[key] !== "boolean") {
          return res.status(400).json({
            success: false,
            message: `${key} must be true or false`,
          });
        }
      }

      // Update only provided notification preferences
      for (const key of notificationKeys) {
        user.settings.notifications[key] = notifications[key];
      }
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Settings updated successfully",
      settings: user.settings,
    });
  } catch (error) {
    console.error("Updating settings error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while updating settings",
    });
  }
};
