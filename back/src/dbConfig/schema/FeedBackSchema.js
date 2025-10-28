const mongoose = require("mongoose");

const FeedBackSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    post_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Post' },
    comment: { type: String, default: null },
    stars: { type: Number, default: 0 },

}, { timestamps: true });

module.exports = FeedBackSchema;