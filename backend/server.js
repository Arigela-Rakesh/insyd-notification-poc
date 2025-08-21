require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const User = require('./models/User');
const Notification = require('./models/Notification');
const Event = require('./models/Event');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/insyd-notifications')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Seed users for demo
const seedUsers = async () => {
  const users = [
    { userId: '1', username: 'alice', email: 'alice@insyd.com' },
    { userId: '2', username: 'bob', email: 'bob@insyd.com' },
    { userId: '3', username: 'charlie', email: 'charlie@insyd.com' }
  ];
  
  for (const userData of users) {
    await User.findOneAndUpdate(
      { userId: userData.userId },
      userData,
      { upsert: true, new: true }
    );
  }
};

// Process event and create notification
const processEvent = async (event) => {
  const { type, sourceUserId, targetUserId, data } = event;
  
  const sourceUser = await User.findOne({ userId: sourceUserId });
  if (!sourceUser) return;

  let content = '';
  switch (type) {
    case 'like':
      content = `${sourceUser.username} liked your post`;
      break;
    case 'comment':
      content = `${sourceUser.username} commented on your post`;
      break;
    case 'follow':
      content = `${sourceUser.username} started following you`;
      break;
    case 'post':
      content = `${sourceUser.username} shared a new post`;
      break;
    default:
      content = `${sourceUser.username} performed an action`;
  }

  const notification = new Notification({
    userId: targetUserId,
    type,
    content,
    sourceUserId,
    metadata: data
  });

  await notification.save();
};

// Routes
app.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/events', async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    await processEvent(req.body);
    res.status(201).json({ message: 'Event processed successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/notifications/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const notifications = await Notification.find({ userId })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/notifications/:id/read', async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { status: 'read' },
      { new: true }
    );
    res.json(notification);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  await seedUsers();
  console.log('Demo users seeded');
});