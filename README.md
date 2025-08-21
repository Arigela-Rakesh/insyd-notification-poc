# Insyd Notification System POC

A proof-of-concept notification system for Insyd social platform, designed for 100 DAUs with scalability considerations for 1 million DAUs.

## Architecture

- **Frontend**: ReactJS with polling mechanism
- **Backend**: NodeJS/Express with MongoDB
- **Real-time Updates**: 5-second polling interval

## Features

- Event-driven notification system
- Multiple notification types (like, comment, follow, post)
- Real-time notification display
- Mark notifications as read
- Demo user system

## Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)

### Backend Setup
```bash
cd backend
npm install
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Demo Usage
1. Select a user to view their notifications
2. Create events using the form (like, comment, follow, post)
3. Notifications appear automatically via polling
4. Click unread notifications to mark as read

## API Endpoints

- `GET /users` - Get all users
- `POST /events` - Create new event
- `GET /notifications/:userId` - Get user notifications
- `PUT /notifications/:id/read` - Mark notification as read

## Deployment

- Frontend: Deploy to Vercel/Netlify
- Backend: Deploy to Render/Heroku
- Database: MongoDB Atlas

## System Design

See [SYSTEM_DESIGN.md](./SYSTEM_DESIGN.md) for detailed architecture documentation.

## Limitations

- No authentication (simplified for POC)
- Polling-based updates (5-second delay)
- No caching layer
- Single server architecture