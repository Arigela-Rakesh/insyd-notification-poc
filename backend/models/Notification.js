const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  type: { type: String, required: true, enum: ['like', 'comment', 'follow', 'post'] },
  content: { type: String, required: true },
  sourceUserId: { type: String, required: true },
  status: { type: String, default: 'unread', enum: ['read', 'unread'] },
  metadata: { type: Object, default: {} }
}, { timestamps: true });

notificationSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', notificationSchema);