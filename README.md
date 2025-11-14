# Garbage Pickup Management Platform

A complete MERN stack application for managing garbage pickup requests with three user roles: User, Garbage Collector, and Super Admin.

## 🏗️ Architecture Overview

### System Architecture
```
┌─────────────────┐
│   React Frontend │  (Port 3000)
│   Tailwind CSS   │
└────────┬────────┘
         │ HTTP/REST API
┌────────▼────────┐
│  Express Backend │  (Port 5000)
│   Node.js + JWT  │
└────────┬────────┘
         │
┌────────▼────────┐
│   MongoDB       │
│   Database      │
└─────────────────┘
```

### Role-Based Access Control
- **User**: Register, login, create pickup requests, view request status
- **Collector**: View pending requests for assigned pincodes, accept/pick requests, view weekly routes
- **Admin**: Manage collectors, assign pincodes, create weekly routes, view analytics

## 📁 Project Structure

```
garbage-management/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── collectorController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Collector.js
│   │   ├── PickupRequest.js
│   │   ├── WeeklyRoute.js
│   │   └── Admin.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── user.js
│   │   ├── collector.js
│   │   └── admin.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   ├── user/
│   │   │   ├── collector/
│   │   │   └── admin/
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── .env.example
│   └── package.json
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with your backend API URL
npm start
```

## 📚 API Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete endpoint documentation.

## 🗄️ Database Schema

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed schema information.

## 🚢 Deployment

### Backend (Render/Heroku)
1. Push backend code to GitHub
2. Connect repository to Render/Heroku
3. Set environment variables
4. Deploy

### Frontend (Vercel/Netlify)
1. Push frontend code to GitHub
2. Connect repository to Vercel/Netlify
3. Set environment variables (REACT_APP_API_URL)
4. Deploy

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## 📝 License

MIT

