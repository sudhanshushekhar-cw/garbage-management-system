# Setup Instructions

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

## Step 1: Clone/Download the Project

```bash
# If using git
git clone <repository-url>
cd garbage-management

# Or extract the project folder
```

## Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file from example
# On Windows (PowerShell):
Copy-Item env.example .env

# On Mac/Linux:
cp env.example .env

# Edit .env file with your configuration
# Required variables:
# - MONGODB_URI (your MongoDB connection string)
# - JWT_SECRET (a secure random string)
# - PORT (default: 5000)
# - CORS_ORIGIN (default: http://localhost:3000)
```

### MongoDB Setup Options

**Option 1: Local MongoDB**
```bash
# Install MongoDB locally
# Then use in .env:
MONGODB_URI=mongodb://localhost:27017/garbage-management
```

**Option 2: MongoDB Atlas (Cloud)**
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Whitelist your IP (or use 0.0.0.0/0 for development)
5. Get connection string and use in .env:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/garbage-management?retryWrites=true&w=majority
```

### Start Backend Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start

# Server should start on http://localhost:5000
```

## Step 3: Frontend Setup

```bash
# Open a new terminal
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env file from example
# On Windows (PowerShell):
Copy-Item env.example .env

# On Mac/Linux:
cp env.example .env

# Edit .env file:
# REACT_APP_API_URL=http://localhost:5000/api
```

### Start Frontend Development Server

```bash
npm start

# Frontend should start on http://localhost:3000
# Browser will open automatically
```

## Step 4: Create Admin Account

The admin account needs to be created manually in the database. You can use MongoDB Compass, MongoDB Shell, or create a simple script.

### Using MongoDB Shell:

```javascript
// Connect to your database
use garbage-management

// Create admin document (password will be hashed automatically)
db.admins.insertOne({
  email: "admin@example.com",
  passwordHash: "admin123", // This will be hashed by the pre-save hook
  role: "admin"
})
```

### Or create a simple Node.js script:

Create `backend/scripts/createAdmin.js`:

```javascript
require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    const admin = await Admin.create({
      email: 'admin@example.com',
      passwordHash: 'admin123', // Will be hashed automatically
    });
    
    console.log('Admin created:', admin.email);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

createAdmin();
```

Run it:
```bash
cd backend
node scripts/createAdmin.js
```

## Step 5: Test the Application

1. **Test User Registration:**
   - Go to http://localhost:3000/register-user
   - Create a test user account

2. **Test User Login:**
   - Login with your user credentials
   - Create a pickup request

3. **Test Collector Login:**
   - First, create a collector via Admin dashboard
   - Login as collector
   - Accept and mark requests as picked

4. **Test Admin Login:**
   - Login with admin credentials
   - Create collectors
   - Assign routes
   - View analytics

## Troubleshooting

### Backend Issues

**Port already in use:**
```bash
# Change PORT in .env file or kill the process using port 5000
```

**MongoDB connection error:**
- Check MongoDB is running (if local)
- Verify MONGODB_URI in .env
- Check network access (if using Atlas)

**JWT errors:**
- Ensure JWT_SECRET is set in .env
- Use a strong, random string for production

### Frontend Issues

**API connection errors:**
- Verify REACT_APP_API_URL in frontend/.env
- Check backend server is running
- Check CORS settings in backend

**Build errors:**
- Delete node_modules and package-lock.json
- Run `npm install` again

## Next Steps

- Review [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for API details
- Check [DEPLOYMENT.md](./DEPLOYMENT.md) for production deployment
- See [ARCHITECTURE.md](./ARCHITECTURE.md) for system design

