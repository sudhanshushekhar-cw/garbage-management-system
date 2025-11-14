# Quick Start Guide

## 🚀 Get Running in 5 Minutes

### 1. Backend (Terminal 1)

```bash
cd backend
npm install
cp env.example .env
# Edit .env: Add your MONGODB_URI and JWT_SECRET
npm start
```

### 2. Frontend (Terminal 2)

```bash
cd frontend
npm install
cp env.example .env
# Edit .env: REACT_APP_API_URL=http://localhost:5000/api
npm start
```

### 3. Create Admin Account

Run this in MongoDB shell or create a script:

```javascript
use garbage-management
db.admins.insertOne({
  email: "admin@example.com",
  passwordHash: "admin123",
  role: "admin"
})
```

### 4. Access Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

### 5. Test Flow

1. Register as User → Create pickup request
2. Login as Admin → Create Collector → Assign pincodes
3. Login as Collector → Accept request → Mark as picked
4. Check User dashboard → See updated status

## 📋 Default Credentials (After Setup)

**Admin:**
- Email: admin@example.com
- Password: admin123

**Note:** Change admin password immediately in production!

## 🔧 Common Issues

**Backend won't start:**
- Check MongoDB is running
- Verify MONGODB_URI in .env

**Frontend can't connect:**
- Check backend is running on port 5000
- Verify REACT_APP_API_URL in frontend/.env

**CORS errors:**
- Add frontend URL to CORS_ORIGIN in backend/.env

## 📚 Next Steps

- Read [SETUP.md](./SETUP.md) for detailed setup
- Check [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for API details
- Review [ARCHITECTURE.md](./ARCHITECTURE.md) for system design

