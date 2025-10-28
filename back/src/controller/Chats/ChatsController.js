const DB = require("../../dbConfig/schema/schema");

const ChatsController = {
  async sendChatRequest(req, res) {
    try {
      const senderId = req.user._id;
      const { receiverId } = req.params;

      const existingRoom = await DB.Room.findOne({
        type: "personal",
        participants: { $all: [senderId, receiverId] },
      });

      if (existingRoom)
        return res.errorResponse(true, "Chat already exists", 400);

      const room = new DB.Room({
        type: "personal",
        participants: [senderId, receiverId],
        status: "pending",
      });

      await room.save();

      return res.successResponse(true, room, "Friend request sent");
    } catch (err) {
      console.error(err);
      return res.errorResponse(true, "Error sending request", 500);
    }
  },

  async acceptChatRequest(req, res) {
    try {
      const { roomId } = req.params;
      const userId = req.user._id;

      const room = await DB.Room.findById(roomId);
      if (
        !room ||
        room.type !== "personal" ||
        !room.participants.includes(userId)
      )
        return res.errorResponse(true, "Invalid request", 400);

      room.status = "accepted";
      await room.save();

      return res.successResponse(true, room, "Friend request accepted");
    } catch (err) {
      console.error(err);
      return res.errorResponse(true, "Error accepting request", 500);
    }
  },

  async sendMessage(req, res) {
    try {
      const { roomId } = req.params;
      const { content } = req.body;
      const senderId = req.user._id;

      const room = await DB.Room.findById(roomId);
      if (!room || !room.participants.includes(senderId))
        return res.errorResponse(true, "Unauthorized or room not found", 403);

      if (room.type === "personal" && room.status !== "accepted")
        return res.errorResponse(true, "Chat not accepted yet", 403);

      room.messages.push({ sender: senderId, content });
      await room.save();

      return res.successResponse(true, room.messages.at(-1), "Message sent");
    } catch (err) {
      console.error(err);
      return res.errorResponse(true, "Message failed", 500);
    }
  },

  async getChatHistory(req, res) {
    try {
      const { roomId } = req.params;
      const userId = req.user._id;

      const room = await DB.Room.findById(roomId)
        .populate("messages.sender", "name")
        .populate("participants", "name");

      if (!room || !room.participants.includes(userId))
        return res.errorResponse(true, "Not allowed", 403);

      return res.successResponse(true, room.messages, "Fetched history");
    } catch (err) {
      console.error(err);
      return res.errorResponse(true, "Failed to fetch messages", 500);
    }
  },

  async getJoinedRoomByUser(req, res) {
    try {
      const userId = req.user._id;

      const rooms = await DB.Room.find({
        participants: userId,
      })
        .populate("participants", "name image email")
        .populate("messages.sender", "name email image")
        .populate("group_id", "name image") 
        .sort({ updatedAt: -1 });

      const personalChats = rooms.filter(
        (room) => room.type === "personal" && room.status === "accepted"
      );
      const groups = rooms.filter((room) => room.type === "group");

      return res.successResponse(
        true,
        { personalChats, groups },
        "Fetched joined rooms"
      );
    } catch (err) {
      console.error(err);
      return res.errorResponse(true, "Failed to fetch joined rooms", 500);
    }
  },
};

module.exports = ChatsController;
