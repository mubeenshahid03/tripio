const mongoose = require("mongoose");

const LikeSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    post_id: { type: mongoose.Schema.Types.ObjectId, ref: "Post" },
    like: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = LikeSchema;
