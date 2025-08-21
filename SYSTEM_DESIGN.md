# Insyd Notification System - System Design Document

## Introduction

This document outlines the design of a notification system for Insyd, a social web platform for the Architecture Industry. The system is designed to handle 100 DAUs initially with scalability considerations for 1 million DAUs.

## System Overview

The notification system keeps users engaged by delivering real-time updates about:
- Likes on their posts
- Comments on their posts  
- New followers
- Posts from followed users
- Organic content discovery

## Architecture

### Core Components

1. **Event Source**: User actions that trigger notifications (likes, comments, follows)
2. **Event Processing Service**: Processes events and generates notifications
3. **Notification Storage**: MongoDB database storing notifications and user data
4. **Notification API**: REST endpoints for creating and retrieving notifications
5. **Real-time Delivery**: Polling mechanism for frontend updates
6. **Frontend Client**: ReactJS app displaying notifications

### System Flow

```
User Action → Event Creation → Event Processing → Notification Generation → Storage → Frontend Polling → Display
```

1. User performs an action (like, comment, follow)
2. Event is created via POST /events API
3. Event processor generates appropriate notifications
4. Notifications stored in MongoDB
5. Frontend polls for new notifications
6. Notifications displayed to users

### Architecture Diagram

```
┌─────────────┐    ┌──────────────┐    ┌─────────────┐
│   Frontend  │───▶│   NodeJS     │───▶│  MongoDB    │
│   (React)   │    │   Backend    │    │  Database   │
│             │◀───│              │◀───│             │
└─────────────┘    └──────────────┘    └─────────────┘
      │                     │
      │                     ▼
      │            ┌──────────────┐
      └───────────▶│ Notification │
        Polling    │  Processing  │
                   └──────────────┘
```

## Data Design

### Database Schema

**Users Collection:**
```javascript
{
  _id: ObjectId,
  userId: String,
  username: String,
  email: String
}
```

**Notifications Collection:**
```javascript
{
  _id: ObjectId,
  userId: String,        // Recipient
  type: String,          // 'like', 'comment', 'follow', 'post'
  content: String,       // Notification message
  sourceUserId: String,  // Who triggered the notification
  status: String,        // 'unread', 'read'
  timestamp: Date,
  metadata: Object       // Additional data (postId, etc.)
}
```

**Events Collection:**
```javascript
{
  _id: ObjectId,
  type: String,          // Event type
  sourceUserId: String,  // Who performed the action
  targetUserId: String,  // Who is affected
  data: Object,          // Event-specific data
  timestamp: Date
}
```

## Scale Considerations

### For 100 DAUs (Current)
- Single MongoDB instance
- Simple polling mechanism (5-second intervals)
- Single NodeJS server
- Basic indexing on userId and timestamp

### For 1 Million DAUs (Future)
- **Database Sharding**: Shard notifications by userId
- **Message Queue**: Implement Redis/RabbitMQ for event processing
- **WebSocket**: Replace polling with real-time connections
- **Load Balancing**: Multiple backend instances
- **Caching**: Redis for frequently accessed notifications
- **Rate Limiting**: Prevent notification spam

## Performance Optimizations

1. **Database Indexing**: Index on userId, timestamp, and status
2. **Pagination**: Limit notifications per request (20-50 items)
3. **Asynchronous Processing**: Non-blocking event processing
4. **Connection Pooling**: Efficient database connections
5. **Batch Operations**: Group similar notifications

## Limitations

1. **Polling Latency**: 5-second delay in notification delivery
2. **Single Server**: Bottleneck for high concurrent users
3. **No Caching**: Repeated database queries for same data
4. **No Authentication**: Simplified user identification
5. **Basic Error Handling**: Limited retry mechanisms
6. **No Notification Preferences**: All users receive all notification types

## Technology Stack

- **Frontend**: ReactJS with Axios for API calls
- **Backend**: NodeJS with Express framework
- **Database**: MongoDB with Mongoose ODM
- **Deployment**: Vercel (Frontend), Render (Backend)

## API Endpoints

- `POST /events` - Create new event
- `GET /notifications/:userId` - Get user notifications
- `PUT /notifications/:id/read` - Mark notification as read
- `GET /users` - Get all users (for demo)

## Conclusion

This design provides a solid foundation for Insyd's notification system, balancing simplicity for the POC while considering future scalability needs. The event-driven architecture allows for easy extension of notification types and delivery channels as the platform grows.