const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    name: { type: String, default: null },
    email: { type: String, default: null },
    verification_code: { type: String, default: null },
    verify_isActive: { type: String, default: false },
    password: { type: String, default: false },
    interest: { type: [String], default: [] },
    birth: { type: Date, default: Date.now },
    image: { type: String, default: null },
    location: { type: String, default: null },
    gender: { type: String, default: null }
}, { timestamps: true });

module.exports = UserSchema;