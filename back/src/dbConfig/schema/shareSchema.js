const mongoose = require("mongoose");

const ShareSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    post_id: { type: mongoose.Schema.Types.ObjectId, ref: "Post" },
    share: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = ShareSchema;
