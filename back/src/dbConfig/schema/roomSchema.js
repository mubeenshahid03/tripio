const mongoose = require("mongoose");

const RoomSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["group", "personal"], required: true },
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    group_id: { type: mongoose.Schema.Types.ObjectId, ref: "Groups" },
    status: { type: String, enum: ["pending", "accepted"], default: "pending" },
    messages: [
      {
        sender: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        content: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

module.exports = RoomSchema;