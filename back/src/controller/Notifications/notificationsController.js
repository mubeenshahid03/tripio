const DB = require("../../dbConfig/schema/schema");

const notificationsController = {
    async getNotifications(req, res) {
        try {
            const user = req?.user;

            const notifications = await DB.Notification.find({ user_id: user._id })
                .sort({ createdAt: -1 })

            const unReadNotifiactionsCount = await DB.Notification.countDocuments({
                user_id: user._id,
                isRead: false
            });
            return res.successResponse(false, { ...notifications, unReadNotifiactionsCount }, "Notifications fetched successfully.");
        } catch (error) {
            console.error("Error fetching notifications:", error);
            return res.errorResponse(true, "Error fetching notifications.", 500);
        }
    },
    async markNotificationAsRead(req, res) {
        try {
            const notificationId = req.params.id;
            const user = req.user;

            const notification = await DB.Notification.findOneAndUpdate(
                { _id: notificationId, user_id: user._id },
                { isRead: true },
                { new: true }
            );

            if (!notification) {
                return res.errorResponse(true, "Notification not found or already read.", 404);
            }

            return res.successResponse(false, notification, "Notification marked as read.");
        } catch (error) {
            console.error("Error marking notification as read:", error);
            return res.errorResponse(true, "Error marking notification as read.", 500);
        }
    },
    async registerDevice(req, res) {
        try {
            const { deviceToken } = req.body;
            const user = req.user;

            if (!deviceToken || !user || !user._id) {
                return res.errorResponse(false, "Device token and user are required.");
            }

            const result = await DB.Device.findOneAndUpdate(
                { user_id: user._id },
                { device_token: deviceToken },
                { upsert: true, new: true, setDefaultsOnInsert: true }
            );

            const message = result.isNew ? "Device registered successfully." : "Device token updated successfully.";
            return res.successResponse(false, null, message);
        } catch (error) {
            console.error("Error registering device:", error);
            return res.errorResponse(true, "Error registering device.", 500);
        }
    }
};

module.exports = notificationsController;