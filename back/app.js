// importing Modules
const express = require("express");
const http = require("http");
const cors = require("cors");
const socketIo = require("socket.io");
const fileUpload = require("express-fileupload");
const ENV = require("./src/Helper/ENV/environment");
const restApis = require("./src/routes");
const DB = require("./src/dbConfig/schema/schema");
const PORT = ENV.PORT;

require("./firebase-admin");

// App Configuration
const app = express();
const server = http.createServer(app);

const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

const io = socketIo(server, {
  cors: {
    origin: "*",
  },
});

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload());

// static serves
app.use("/static/files", express.static("./src/upload"));

// Sync Database
require("./src/dbConfig/mdbConnection");

// API Routes
app.use("/api/", restApis);

// api status route
app.get("/status", (req, res) => {
  res.status(200).json({
    status: "Healthy",
    API: "Tripio-Api",
    version: 1.0,
    developer: "Mubeen Shahid",
  });
});

// ========================= SOCKET IO ========================= //

const userSockets = {};

io.on("connection", (socket) => {
  console.log("New client connected:", socket.id);

  // ----------- Group Chat (room based) ----------- //
  socket.on("join_room", async ({ userId, roomId }) => {
    if (roomId) {
      socket.join(roomId.toString());
      console.log(`${userId} joined room ${roomId}`);
    } else {
      const rooms = await DB.Room.find({ participants: userId });
      rooms.forEach((room) => {
        socket.join(room._id.toString());
      });
      console.log(`${userId} joined their rooms`);
    }
    userSockets[userId] = socket.id;
  });

  socket.on("leave_room", ({ userId, roomId }) => {
    if (roomId) {
      socket.leave(roomId.toString());
      console.log(`${userId} left room ${roomId}`);
    }
  });

  socket.on("send_message", async ({ roomId, userId, content }) => {
    try {
      console.log(
        `User ${userId} is sending message to room ${roomId}: ${content}`
      );

      let room = await DB.Room.findOne({
        $or: [{ group_id: roomId }, { _id: roomId }],
      });
      if (!room) {
        console.error(`Room ${roomId} not found for user ${userId}`);
        return socket.emit("error", "Room not found.");
      }

      let senderUser = await DB.User.findById(userId).select("_id name image");
      if (!senderUser) return socket.emit("error", "Sender not found.");

      const message = {
        sender: {
          _id: senderUser._id,
          name: senderUser.name,
          image: senderUser.image || null,
        },
        content,
        timestamp: new Date(),
      };

      room.messages.push(message);
      await room.save();

      io.to(roomId).emit("receive_message", { roomId, message });
      console.log(`Message emitted to room ${roomId}:`, message);
    } catch (err) {
      console.error(err);
      socket.emit("error", "Failed to send message");
    }
  });

  // ----------- Personal Chat (1-to-1) ----------- //

  // Initialize a chat if it doesn't exist
  socket.on("start_personal_chat", async ({ senderId, receiverId }) => {
    try {
      const chat = await DB.PersonalChat.findOne({
        $or: [
          { sender: senderId, receiver: receiverId },
          { sender: receiverId, receiver: senderId },
        ],
      });

      if (!chat) {
        const newChat = new DB.PersonalChat({
          sender: senderId,
          receiver: receiverId,
          status: "accepted",
          messages: [],
        });
        await newChat.save();
      }

      console.log(
        `Personal chat exists/created between ${senderId} and ${receiverId}`
      );
      socket.emit("chat_initialized", { success: true });
    } catch (error) {
      console.error("Error initializing personal chat:", error);
      socket.emit("chat_initialized", { success: false });
    }
  });

  // Handle sending personal messages
  socket.on("personal_message", async ({ senderId, receiverId, content }) => {
    try {
      console.log(
        `[SOCKET] personal_message event: senderId=${senderId}, receiverId=${receiverId}, content=`,
        content
      );
      if (!senderId || !receiverId || !content) {
        console.log("[SOCKET] personal_message: missing required fields");
        return socket.emit("error", "Missing required fields");
      }

      let chat = await DB.PersonalChat.findOne({
        $or: [
          { sender: senderId, receiver: receiverId },
          { sender: receiverId, receiver: senderId },
        ],
      });

      if (!chat) {
        chat = new DB.PersonalChat({
          sender: senderId,
          receiver: receiverId,
          status: "accepted",
          messages: [],
        });
        console.log(
          `[SOCKET] personal_message: Created new PersonalChat between ${senderId} and ${receiverId}`
        );
      }

      const newMessage = {
        sender: senderId,
        content,
        timestamp: new Date(),
      };

      chat.messages.push(newMessage);
      await chat.save();
      console.log(
        `[SOCKET] personal_message: Message saved to chat ${chat._id}`
      );

      // Send message back to sender
      socket.emit("personal_message_sent", {
        to: receiverId,
        from: senderId,
        content,
        timestamp: newMessage.timestamp,
      });
      console.log(
        `[SOCKET] personal_message: Sent confirmation to sender ${senderId}`
      );

      // Send message to receiver if online
      const receiverSocketId = userSockets[receiverId];
      if (receiverSocketId && io.sockets.sockets.get(receiverSocketId)) {
        io.to(receiverSocketId).emit("personal_message_received", {
          from: senderId,
          content,
          timestamp: newMessage.timestamp,
        });
        console.log(
          `[SOCKET] personal_message: Delivered to receiver ${receiverId} (socketId=${receiverSocketId})`
        );
      } else {
        console.log(
          `[SOCKET] personal_message: Receiver ${receiverId} is offline or not connected.`
        );
      }

      console.log(`Personal message sent from ${senderId} to ${receiverId}`);
    } catch (err) {
      console.error("Error sending personal message:", err);
      socket.emit("error", "Failed to send personal message");
    }
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected", socket.id);
  });
});

// ====================== START SERVER ====================== //
server.listen(PORT, () =>
  console.log(`Tenat system server is running on ${ENV.BASE_URL}`)
);
