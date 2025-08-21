# Insyd Notification Backend

NodeJS/Express backend for the notification system POC.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set environment variables in `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/insyd-notifications
```

3. Start the server:
```bash
npm start
```

## API Endpoints

### GET /users
Returns all demo users.

### POST /events
Create a new event that triggers notifications.
```json
{
  "type": "like",
  "sourceUserId": "2",
  "targetUserId": "1",
  "data": {}
}
```

### GET /notifications/:userId
Get notifications for a specific user.

### PUT /notifications/:id/read
Mark a notification as read.

## Database Schema

- **Users**: userId, username, email
- **Notifications**: userId, type, content, sourceUserId, status, metadata
- **Events**: type, sourceUserId, targetUserId, data

## Deployment

For production deployment:
1. Set MONGODB_URI to MongoDB Atlas connection string
2. Deploy to Render, Heroku, or similar platform
3. Update frontend API_BASE URL