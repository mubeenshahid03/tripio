const mongoose = require('mongoose');

const DeviceSchema = new mongoose.Schema(
    {
        user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        device_token: { type: String, required: true },
        is_active: { type: Boolean, default: true },
    },
    { timestamps: true }
);

module.exports = DeviceSchema;