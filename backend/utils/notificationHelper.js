import Notification from "../models/Notification.js";

// Create a notification for a user
const createNotification = async ({
  user,
  type,
  title,
  message,
  relatedId = null,
}) => {
  try {
    const notification = await Notification.create({
      user,
      type,
      title,
      message,
      relatedId,
    });

    return notification;
  } catch (error) {
    console.error("Creating notification error:", error);
    return null;
  }
};

export default createNotification;
