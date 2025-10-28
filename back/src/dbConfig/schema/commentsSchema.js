const mongoose = require("mongoose");

const CommentSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    post_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
      default: null,
    },
    content: { type: String, default: null },
    likes: { type: Number, default: 0 },
    share: { type: Number, default: 0 },
    parent_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comments",
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = CommentSchema;
