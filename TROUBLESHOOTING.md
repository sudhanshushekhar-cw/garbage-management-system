# Registration Troubleshooting Guide

## 🔍 Common Registration Errors & Solutions

### 1. "Registration failed" (Generic Error)

**Possible Causes:**
- Backend server not running
- MongoDB not connected
- Network connection issue
- Invalid data format

**Solutions:**
1. **Check Backend Server:**
   ```powershell
   cd backend
   npm start
   ```
   Make sure you see: "Server running in development mode on port 5000"

2. **Check MongoDB Connection:**
   - Verify MongoDB is running (if local)
   - Check `backend/.env` file has correct `MONGODB_URI`
   - Test connection: `mongodb://localhost:27017/garbage-management`

3. **Check Network:**
   - Verify `frontend/.env` has: `REACT_APP_API_URL=http://localhost:5000/api`
   - Check browser console for CORS errors

### 2. "Please provide all required fields"

**Cause:** Missing required field

**Solution:**
- Fill all fields: Name, Email, Phone, Password, Pincode
- Check no field is empty

### 3. "Password must be at least 6 characters"

**Cause:** Password too short

**Solution:**
- Use password with minimum 6 characters

### 4. "Email already exists"

**Cause:** Email already registered

**Solution:**
- Use a different email address
- Or login with existing account

### 5. "User already exists"

**Cause:** Email already in database

**Solution:**
- Try different email
- Or sign in with existing account

### 6. MongoDB Connection Error

**Error:** "MongoDB connection failed"

**Solutions:**

**For Local MongoDB:**
```powershell
# Start MongoDB service
net start MongoDB
# Or if installed as service
```

**For MongoDB Atlas:**
1. Check connection string in `backend/.env`
2. Verify network access (whitelist IP)
3. Check username/password in connection string

### 7. CORS Error

**Error:** "CORS policy blocked"

**Solution:**
Update `backend/.env`:
```env
CORS_ORIGIN=http://localhost:3000
```

### 8. Backend Not Responding

**Error:** "Network Error" or "Connection refused"

**Solutions:**
1. Check backend is running on port 5000
2. Check no other app using port 5000
3. Verify `REACT_APP_API_URL` in frontend/.env

## 🔧 Debug Steps

### Step 1: Check Backend Logs
Look at backend terminal for error messages

### Step 2: Check Browser Console
Open browser DevTools (F12) → Console tab
Look for error messages

### Step 3: Check Network Tab
Open DevTools → Network tab
Try registration again
Check the `/auth/register-user` request:
- Status code
- Response body
- Error message

### Step 4: Test Backend Directly

Use Postman or curl:
```bash
curl -X POST http://localhost:5000/api/auth/register-user \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "1234567890",
    "password": "test123",
    "pincode": "800001"
  }'
```

### Step 5: Check Database

If using MongoDB Compass or shell:
```javascript
use garbage-management
db.users.find()
```

## ✅ Quick Fix Checklist

- [ ] Backend server running on port 5000
- [ ] Frontend server running on port 3000
- [ ] MongoDB connected (check backend logs)
- [ ] All form fields filled
- [ ] Password at least 6 characters
- [ ] Email not already used
- [ ] `.env` files configured correctly
- [ ] No CORS errors in browser console
- [ ] Network tab shows proper API call

## 🆘 Still Not Working?

1. **Clear browser cache and localStorage:**
   ```javascript
   // In browser console
   localStorage.clear()
   ```

2. **Restart both servers:**
   - Stop backend (Ctrl+C)
   - Stop frontend (Ctrl+C)
   - Start backend again
   - Start frontend again

3. **Check for typos:**
   - Email format: `user@example.com`
   - Phone: numbers only
   - Pincode: valid format

4. **Check backend terminal for detailed errors**

5. **Verify MongoDB is accessible**

---

**Note:** Most registration errors are due to:
1. Backend not running
2. MongoDB not connected
3. Missing required fields
4. Email already exists

Fix these first!

