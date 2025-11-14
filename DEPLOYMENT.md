# Deployment Guide

## Backend Deployment (Render/Heroku)

### Option 1: Render

1. **Create Account**: Sign up at [render.com](https://render.com)

2. **Create New Web Service**:
   - Connect your GitHub repository
   - Select the `backend` folder as root directory
   - Build Command: `npm install`
   - Start Command: `node server.js`

3. **Environment Variables**:
   ```
   NODE_ENV=production
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_secure_jwt_secret_key
   ```

4. **Deploy**: Click "Create Web Service"

5. **Get Backend URL**: `https://your-app.onrender.com`

### Option 2: Heroku

1. **Install Heroku CLI**: [heroku.com/cli](https://devcenter.heroku.com/articles/heroku-cli)

2. **Login**:
   ```bash
   heroku login
   ```

3. **Create App**:
   ```bash
   cd backend
   heroku create your-app-name
   ```

4. **Set Environment Variables**:
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI=your_mongodb_atlas_connection_string
   heroku config:set JWT_SECRET=your_secure_jwt_secret_key
   ```

5. **Deploy**:
   ```bash
   git push heroku master
   ```

6. **Get Backend URL**: `https://your-app-name.herokuapp.com`

---

## Frontend Deployment (Vercel/Netlify)

### Option 1: Vercel

1. **Create Account**: Sign up at [vercel.com](https://vercel.com)

2. **Import Project**:
   - Connect your GitHub repository
   - Select the `frontend` folder as root directory
   - Framework Preset: React

3. **Environment Variables**:
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com/api
   ```

4. **Deploy**: Click "Deploy"

5. **Get Frontend URL**: `https://your-app.vercel.app`

### Option 2: Netlify

1. **Create Account**: Sign up at [netlify.com](https://netlify.com)

2. **New Site from Git**:
   - Connect your GitHub repository
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `build`

3. **Environment Variables**:
   - Go to Site settings → Environment variables
   - Add: `REACT_APP_API_URL` = `https://your-backend-url.onrender.com/api`

4. **Deploy**: Click "Deploy site"

5. **Get Frontend URL**: `https://your-app.netlify.app`

---

## MongoDB Atlas Setup

1. **Create Account**: [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)

2. **Create Cluster**: Free tier (M0) is sufficient

3. **Database Access**:
   - Create database user
   - Set username and password

4. **Network Access**:
   - Add IP address: `0.0.0.0/0` (allow all) or your server IP

5. **Get Connection String**:
   - Click "Connect" → "Connect your application"
   - Copy connection string
   - Replace `<password>` with your database password
   - Example: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/garbage-management?retryWrites=true&w=majority`

---

## Post-Deployment Checklist

- [ ] Backend deployed and accessible
- [ ] Frontend deployed and accessible
- [ ] Environment variables set correctly
- [ ] MongoDB connection working
- [ ] CORS configured for frontend URL
- [ ] Test user registration
- [ ] Test admin login
- [ ] Test request creation
- [ ] Test collector assignment

---

## Troubleshooting

### CORS Issues
If frontend can't connect to backend, add frontend URL to CORS in `backend/server.js`:
```javascript
app.use(cors({
  origin: ['http://localhost:3000', 'https://your-frontend.vercel.app']
}));
```

### MongoDB Connection Issues
- Check MongoDB Atlas network access settings
- Verify connection string format
- Ensure database user has read/write permissions

### Environment Variables Not Working
- Restart deployment after adding variables
- Check variable names match exactly (case-sensitive)
- Verify no extra spaces in values

