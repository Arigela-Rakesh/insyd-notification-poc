const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  type: { type: String, required: true },
  sourceUserId: { type: String, required: true },
  targetUserId: { type: String, required: true },
  data: { type: Object, default: {} }
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);