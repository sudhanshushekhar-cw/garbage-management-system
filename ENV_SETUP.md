# .env Files Setup Guide

## 📍 .env Files कहाँ बनाएं?

### 1. Backend .env File
**Location**: `backend/.env`

**Content**:
```env
# Server Configuration
NODE_ENV=development
PORT=5000

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/garbage-management
# For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/garbage-management?retryWrites=true&w=majority

# JWT Secret (change this to a secure random string in production)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# CORS Origin (comma-separated for multiple origins)
CORS_ORIGIN=http://localhost:3000
```

### 2. Frontend .env File
**Location**: `frontend/.env`

**Content**:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🔧 कैसे बनाएं?

### Windows PowerShell में:

**Backend के लिए:**
```powershell
cd backend
# .env file manually बनाएं या copy करें:
Copy-Item .env.example .env
# फिर .env file को edit करें
```

**Frontend के लिए:**
```powershell
cd frontend
# .env file manually बनाएं या copy करें:
Copy-Item .env.example .env
# फिर .env file को edit करें
```

### Manual तरीका:

1. **Backend folder में जाएं** (`backend/`)
2. **नई file बनाएं** जिसका नाम `.env` हो
3. **ऊपर दिया गया content paste करें**
4. **MONGODB_URI और JWT_SECRET को अपने values से replace करें**

5. **Frontend folder में जाएं** (`frontend/`)
6. **नई file बनाएं** जिसका नाम `.env` हो
7. **`REACT_APP_API_URL=http://localhost:5000/api` paste करें**

## ⚙️ Configuration

### Backend .env में बदलने वाली चीजें:

1. **MONGODB_URI**: 
   - Local MongoDB: `mongodb://localhost:27017/garbage-management`
   - MongoDB Atlas: अपना connection string paste करें

2. **JWT_SECRET**: 
   - एक strong random string use करें
   - Example: `my_super_secret_key_12345_change_this`

3. **CORS_ORIGIN**: 
   - Frontend URL (default: `http://localhost:3000`)
   - Production में अपना domain add करें

### Frontend .env में:

- **REACT_APP_API_URL**: 
  - Development: `http://localhost:5000/api`
  - Production: अपने backend URL के साथ `/api` add करें

## ✅ Verify करें

दोनों folders में `.env` files बनने के बाद:

```powershell
# Backend check
cd backend
Test-Path .env  # Should return True

# Frontend check  
cd frontend
Test-Path .env  # Should return True
```

## 🚨 Important Notes

- `.env` files को **NEVER commit** करें Git में (already in .gitignore)
- `.env.example` files को commit कर सकते हैं (template के लिए)
- Production में strong JWT_SECRET use करें
- MongoDB Atlas में network access allow करें

## 📝 Quick Setup Commands

```powershell
# Backend
cd backend
@"
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/garbage-management
JWT_SECRET=your_secret_key_here
CORS_ORIGIN=http://localhost:3000
"@ | Out-File -FilePath .env -Encoding utf8

# Frontend
cd ..\frontend
@"
REACT_APP_API_URL=http://localhost:5000/api
"@ | Out-File -FilePath .env -Encoding utf8
```

---

**Note**: अगर files already बन गई हैं, तो बस उन्हें edit करके अपने values डालें!

