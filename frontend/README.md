# Insyd Notification Frontend

ReactJS frontend for the notification system POC.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open http://localhost:3000

## Features

- View notifications for different users
- Create events to trigger notifications
- Real-time updates via polling (5-second interval)
- Mark notifications as read by clicking

## Configuration

Update `API_BASE` in `src/App.js` for production deployment:
```javascript
const API_BASE = 'https://your-backend-url.com';
```

## Build for Production

```bash
npm run build
```

## Deployment

Deploy the `build` folder to:
- Vercel: `vercel --prod`
- Netlify: Drag and drop build folder
- Any static hosting service