const DB = require("../../dbConfig/schema/schema");
const sendNotification = require("../../Helper/sendPush");

const PersonalChatController = {

    async sendChatRequest(req, res) {
        try {
            const { receiverId } = req.body;
            const senderId = req.user._id;
            if (!receiverId) {
                return res.errorResponse(true, "Receiver ID is required", 400);
            }
            if (receiverId.toString() === senderId.toString()) {
                return res.errorResponse(true, "Cannot send request to yourself", 400);
            }
            const existingRequest = await DB.PersonalChat.findOne({
                $or: [
                    { sender: senderId, receiver: receiverId },
                    { sender: receiverId, receiver: senderId }
                ]
            });
            if (existingRequest) {
                return res.errorResponse(true, "Chat request already exists", 409);
            }
            const newChat = await DB.PersonalChat.create({
                sender: senderId,
                receiver: receiverId
            });
            const receiver = await DB.Device.findOne({
                user_id: receiverId
            });

            if (receiver && receiver.device_token) {
                const token = receiver.device_token;
                const userName = req.user.name || "A user";
                await sendNotification(
                    token,
                    "New Chat Request",
                    `${userName} has sent you a chat request.`,
                );

                // save notification in DB
                await DB.Notification.create({
                    user_id: receiverId,
                    title: `New Chat Request`,
                    body: `${req.user.name} has sent you a chat request.`,
                    isRead: false
                });
            }
            return res.successResponse(true, newChat, "Chat request sent");
        } catch (err) {
            console.error(err);
            return res.errorResponse(true, "Message failed", 500);
        }
    },
    async getChatHistory(req, res) {
        try {
            const userId = req.user._id;
            const chats = await DB.PersonalChat.find({
                status: "accepted",
                $or: [
                    { sender: userId },
                    { receiver: userId }
                ]
            })
                .populate("messages.sender", "name image")
                .populate("sender", "name image")
                .populate("receiver", "name image");

            if (!chats || chats.length === 0) {
                return res.successResponse(false, [], "No chat history found");
            }

            // Optionally, you can return all messages from all chats, or the full chat objects
            // Here, returning all chat objects
            return res.successResponse(false, chats, "Chat history retrieved");
        } catch (err) {
            console.error(err);
            return res.errorResponse(true, "Error retrieving chat history", 500);
        }
    },
    async acceptRequest(req, res) {
        try {
            const { requestId } = req.body;
            const userId = req.user._id;
            const chat = await DB.PersonalChat.findById(requestId);
            if (!chat || (chat.receiver.toString() !== userId.toString())) {
                return res.errorResponse(true, "Invalid request", 400);
            }
            chat.status = "accepted";
            await chat.save();
            const sender = await DB.Device.findOne({
                user_id: chat.sender
            });
            if (sender && sender.device_token) {
                const token = sender.device_token;
                const userName = req.user.name || "A user";
                await sendNotification(
                    token,
                    "Chat Request Accepted",
                    `${userName} has accepted your chat request.`,
                );
                // save notification in DB
                await DB.Notification.create({
                    user_id: chat.sender,
                    title: `Chat Request Accepted`,
                    body: `${req.user.name} has accepted your chat request.`,
                    isRead: false
                });
            }
            return res.successResponse(true, chat, "Chat request accepted");
        } catch (err) {
            console.error(err);
            return res.errorResponse(true, "Error accepting request", 500);
        }
    },
    async rejectRequest(req, res) {
        try {
            const { chatId } = req.params;
            const userId = req.user._id;
            const chat = await DB.PersonalChat.findById(chatId);
            if (!chat || (chat.receiver.toString() !== userId.toString())) {
                return res.errorResponse(true, "Invalid request", 400);
            }
            chat.status = "rejected";
            await chat.save();
            return res.successResponse(true, chat, "Chat request rejected");
        } catch (err) {
            console.error(err);
            return res.errorResponse(true, "Error rejecting request", 500);
        }
    },
    async deleteChat(req, res) {
        try {
            const { chatId } = req.params;
            const userId = req.user._id;
            const chat = await DB.PersonalChat.findById(chatId);
            if (!chat || (chat.sender.toString() !== userId.toString() && chat.receiver.toString() !== userId.toString())) {
                return res.errorResponse(true, "Unauthorized or chat not found", 403);
            }
            await DB.PersonalChat.deleteOne({ _id: chatId });
            return res.successResponse(true, null, "Chat deleted successfully");
        } catch (err) {
            console.error(err);
            return res.errorResponse(true, "Error deleting chat", 500);
        }
    },
    async getPersonalChatRequests(req, res) {
        try {
            const userId = req.user._id;
            const requests = await DB.PersonalChat.find({
                $or: [
                    { receiver: userId, status: "pending" },
                ]
            })
                .populate('sender', 'name image email')
                .populate('receiver', 'name image email')
                .sort({ createdAt: -1 });

            return res.successResponse(true, requests, "Personal chat requests fetched");
        } catch (err) {
            console.error(err);
            return res.errorResponse(true, "Error fetching personal chat requests", 500);
        }
    }
};

module.exports = PersonalChatController;