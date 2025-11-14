# 🚀 How to Start the Servers

## ❌ Error का कारण

आप root folder (`Garbage`) से `npm start` चला रहे थे, लेकिन `package.json` files `backend` और `frontend` folders में हैं!

## ✅ सही तरीका

### Option 1: दो अलग Terminals में (Recommended)

**Terminal 1 - Backend Server:**
```powershell
cd backend
npm start
```

**Terminal 2 - Frontend Server:**
```powershell
cd frontend
npm start
```

### Option 2: PowerShell Script से

एक script बनाएं जो दोनों start करे:

```powershell
# start-servers.ps1
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm start"
Start-Sleep -Seconds 2
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm start"
```

## 📋 Step-by-Step Instructions

### Step 1: Backend Start करें

```powershell
# Root folder से
cd backend

# Dependencies check (पहली बार)
npm install

# Server start
npm start
```

**Expected Output:**
```
Server running in development mode on port 5000
MongoDB Connected: ...
```

### Step 2: Frontend Start करें (नया Terminal खोलें)

```powershell
# Root folder से
cd frontend

# Dependencies check (पहली बार)
npm install

# Server start
npm start
```

**Expected Output:**
```
Compiled successfully!
You can now view garbage-management-frontend in the browser.
  Local:            http://localhost:3000
```

## 🔍 Troubleshooting

### Error: "Cannot find module"
```powershell
# Backend में
cd backend
npm install

# Frontend में
cd frontend
npm install
```

### Error: "Port already in use"
- Backend port 5000 already use हो रहा है
- Frontend port 3000 already use हो रहा है
- Solution: उस process को kill करें या port change करें

### Error: "MongoDB connection failed"
- MongoDB running है या नहीं check करें
- `backend/.env` में `MONGODB_URI` check करें

## 📝 Quick Reference

| Command | Location | Purpose |
|---------|----------|---------|
| `cd backend` | Root | Backend folder में जाएं |
| `npm start` | Backend | Backend server start |
| `cd frontend` | Root | Frontend folder में जाएं |
| `npm start` | Frontend | Frontend server start |

## 🎯 Complete Startup Sequence

```powershell
# Terminal 1
cd C:\Users\dell\Desktop\Projects\Garbage\backend
npm start

# Terminal 2 (नया खोलें)
cd C:\Users\dell\Desktop\Projects\Garbage\frontend
npm start
```

फिर browser में जाएं: http://localhost:3000

---

**Remember**: हमेशा `backend` या `frontend` folder में जाकर ही `npm start` चलाएं!

