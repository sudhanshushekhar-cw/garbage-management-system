# MongoDB Authentication Error Fix

## 🔴 Error: "bad auth : Authentication failed"

### Problem
MongoDB connection string में authentication credentials गलत हैं या database name missing है।

## ✅ Solutions

### Solution 1: Fix Connection String Format

**Current (Wrong):**
```
MONGODB_URI=mongodb+srv://garbage:1234@garbage.erqxvev.mongodb.net/
```

**Correct Format:**
```
MONGODB_URI=mongodb+srv://garbage:1234@garbage.erqxvev.mongodb.net/garbage-management?retryWrites=true&w=majority
```

**Important Points:**
- Database name add करें: `/garbage-management`
- Connection options add करें: `?retryWrites=true&w=majority`

### Solution 2: Verify MongoDB Atlas Credentials

1. **MongoDB Atlas में जाएं:**
   - https://cloud.mongodb.com
   - Login करें

2. **Database Access Check करें:**
   - Left menu → "Database Access"
   - Username: `garbage` exists है या नहीं check करें
   - Password reset करें अगर जरूरत हो

3. **Network Access Check करें:**
   - Left menu → "Network Access"
   - Your IP address whitelist है या नहीं
   - Development के लिए: `0.0.0.0/0` add करें (सभी IPs allow)

4. **Connection String Get करें:**
   - Left menu → "Database" → "Connect"
   - "Connect your application" choose करें
   - Copy connection string
   - Password replace करें: `<password>` → अपना password

### Solution 3: Create New Database User

अगर user exist नहीं करता:

1. MongoDB Atlas → Database Access
2. "Add New Database User"
3. Username: `garbage` (या कोई और)
4. Password: strong password set करें
5. Database User Privileges: "Read and write to any database"
6. Save करें

### Solution 4: Use Local MongoDB (Alternative)

अगर Atlas में problem है, local MongoDB use करें:

**Update `backend/.env`:**
```env
MONGODB_URI=mongodb://localhost:27017/garbage-management
```

**Local MongoDB Install करें:**
- Download: https://www.mongodb.com/try/download/community
- Install करें
- Service start करें

## 🔧 Step-by-Step Fix

### Step 1: Update .env File

```powershell
cd backend
# .env file edit करें
notepad .env
```

**Update MONGODB_URI:**
```env
MONGODB_URI=mongodb+srv://garbage:YOUR_PASSWORD@garbage.erqxvev.mongodb.net/garbage-management?retryWrites=true&w=majority
```

**Note:** `YOUR_PASSWORD` को अपना actual password से replace करें

### Step 2: Verify Credentials

1. MongoDB Atlas login करें
2. Database Access → Check username/password
3. Network Access → Check IP whitelist

### Step 3: Test Connection

```powershell
cd backend
npm start
```

**Success Message:**
```
MongoDB Connected: garbage.erqxvev.mongodb.net
```

**Error अगर आए:**
- Check password
- Check network access
- Check connection string format

## 🎯 Quick Fix Commands

### Option 1: Fix Connection String (Database name add)

```powershell
cd backend
# .env file edit करें और add करें:
# /garbage-management?retryWrites=true&w=majority
```

### Option 2: Reset Password

1. MongoDB Atlas → Database Access
2. User select करें → "Edit"
3. "Edit Password" → New password set करें
4. `.env` file में update करें

### Option 3: Use Local MongoDB

```powershell
# Install MongoDB locally
# Then update .env:
MONGODB_URI=mongodb://localhost:27017/garbage-management
```

## 📝 Connection String Format

**MongoDB Atlas:**
```
mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/DATABASE_NAME?retryWrites=true&w=majority
```

**Local MongoDB:**
```
mongodb://localhost:27017/DATABASE_NAME
```

## ✅ Checklist

- [ ] Connection string में database name है
- [ ] Username correct है
- [ ] Password correct है
- [ ] Network access whitelist में IP है
- [ ] Connection string format correct है
- [ ] MongoDB Atlas cluster running है

## 🆘 Still Not Working?

1. **MongoDB Atlas में new user create करें:**
   - Simple username/password
   - Network access: `0.0.0.0/0`

2. **Connection string copy करें:**
   - Atlas → Connect → Connect your application
   - Copy और password replace करें

3. **Test करें:**
   ```powershell
   npm start
   ```

---

**Most Common Issue:** Password wrong या connection string में database name missing

Fix these first!

