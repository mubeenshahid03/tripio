const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    title: { type: String, default: null },
    content: { type: String, default: null },
    image: { type: String, default: null },
  },
  { timestamps: true }
);

module.exports = PostSchema;
