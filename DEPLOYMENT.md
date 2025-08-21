# Deployment Guide

## Local Development

### 1. Start Backend
```bash
cd backend
npm install
npm start
```
Backend runs on http://localhost:5000

### 2. Start Frontend
```bash
cd frontend
npm install
npm start
```
Frontend runs on http://localhost:3000

### 3. Test the System
```bash
node test-setup.js
```

## Production Deployment

### Backend (Render/Heroku)

1. **Create MongoDB Atlas Database**
   - Sign up at https://cloud.mongodb.com
   - Create a cluster and get connection string
   - Whitelist all IPs (0.0.0.0/0) for demo

2. **Deploy to Render**
   - Connect GitHub repository
   - Set environment variable: `MONGODB_URI=your_atlas_connection_string`
   - Deploy from `backend` folder

3. **Deploy to Vercel (Alternative)**
   - Install Vercel CLI: `npm i -g vercel`
   - In backend folder: `vercel --prod`
   - Set environment variable in Vercel dashboard

### Frontend (Vercel/Netlify)

1. **Update API URL**
   - Edit `frontend/src/App.js`
   - Change `API_BASE` to your deployed backend URL

2. **Deploy to Vercel**
   - In frontend folder: `npm run build`
   - `vercel --prod`

3. **Deploy to Netlify**
   - Build: `npm run build`
   - Upload `build` folder to Netlify

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/insyd-notifications
```

### Production Backend
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/insyd-notifications
```

## Testing Deployment

1. Visit your deployed frontend URL
2. Select different users from dropdown
3. Create events using the form
4. Verify notifications appear within 5 seconds
5. Click notifications to mark as read

## Troubleshooting

- **CORS Issues**: Ensure backend allows frontend domain
- **Database Connection**: Check MongoDB Atlas IP whitelist
- **API Calls Failing**: Verify backend URL in frontend
- **Build Errors**: Check Node.js version compatibility