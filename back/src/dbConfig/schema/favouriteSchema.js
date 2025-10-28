const mongoose = require("mongoose");

const FavoriteSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    post_id: { type: mongoose.Schema.Types.ObjectId, ref: "Post" },
    favorite: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = FavoriteSchema;
