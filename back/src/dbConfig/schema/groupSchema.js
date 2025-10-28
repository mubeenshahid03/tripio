const mongoose = require("mongoose");

const GroupSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, default: null },
    image: { type: String, default: null },
    about: { type: String, default: null },
    interests: { type: [String], default: [] },
    age: { type: String, default: null },
    gender: { type: String, default: null },
    room: { type: mongoose.Schema.Types.ObjectId, ref: 'Room' },

}, { timestamps: true });

module.exports = GroupSchema;