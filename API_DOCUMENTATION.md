# API Documentation

Base URL: `http://localhost:5000/api` (development) or your deployed backend URL

## Authentication

All protected routes require JWT token in header: `Authorization: Bearer <token>`

---

## Auth Endpoints

### POST /auth/register-user
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "password123",
  "pincode": "800001"
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### POST /auth/login-user
Login as user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** Same as register

### POST /auth/login-collector
Login as collector.

**Request Body:**
```json
{
  "email": "collector@example.com",
  "password": "password123"
}
```

### POST /auth/login-admin
Login as admin.

**Request Body:**
```json
{
  "email": "admin@example.com",
  "password": "admin123"
}
```

---

## User Endpoints

### POST /request/create
Create a pickup request.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "photoUrl": "https://example.com/photo.jpg" // optional
}
```

**Response:**
```json
{
  "request": {
    "_id": "...",
    "userId": "...",
    "userName": "John Doe",
    "pincode": "800001",
    "status": "Pending",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### GET /request/my
Get all requests for logged-in user.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "requests": [
    {
      "_id": "...",
      "status": "Accepted",
      "collectorId": {...},
      "eta": "10:00 AM",
      "createdAt": "..."
    }
  ]
}
```

### GET /collector/weekly-route?pincode=800001
Get weekly route for a pincode.

**Query Params:** `pincode` (required)

**Response:**
```json
{
  "routes": [
    {
      "dayOfWeek": "Monday",
      "time": "10:00",
      "collector": {...}
    }
  ]
}
```

---

## Collector Endpoints

### GET /collector/requests/pending
Get all pending requests for collector's assigned pincodes.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "requests": [
    {
      "_id": "...",
      "userId": {...},
      "userName": "John Doe",
      "pincode": "800001",
      "status": "Pending",
      "createdAt": "..."
    }
  ]
}
```

### POST /collector/request/accept/:id
Accept a pickup request.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "eta": "10:00 AM" // optional
}
```

**Response:**
```json
{
  "message": "Request accepted",
  "request": {...}
}
```

### POST /collector/request/picked/:id
Mark request as picked.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "message": "Request marked as picked",
  "request": {...}
}
```

### GET /collector/routes
Get collector's weekly routes.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "routes": [
    {
      "pincode": "800001",
      "dayOfWeek": "Monday",
      "time": "10:00"
    }
  ]
}
```

---

## Admin Endpoints

### POST /admin/create-collector
Create a new collector.

**Headers:** `Authorization: Bearer <token>` (admin only)

**Request Body:**
```json
{
  "name": "Collector Name",
  "email": "collector@example.com",
  "phone": "1234567890",
  "password": "password123",
  "assignedPincodes": ["800001", "800002"]
}
```

**Response:**
```json
{
  "message": "Collector created",
  "collector": {...}
}
```

### GET /admin/collectors
Get all collectors.

**Headers:** `Authorization: Bearer <token>` (admin only)

**Response:**
```json
{
  "collectors": [...]
}
```

### PUT /admin/collector/:id
Update collector (especially pincodes).

**Headers:** `Authorization: Bearer <token>` (admin only)

**Request Body:**
```json
{
  "assignedPincodes": ["800001", "800002", "800003"]
}
```

### DELETE /admin/collector/:id
Delete a collector.

**Headers:** `Authorization: Bearer <token>` (admin only)

### POST /admin/routes/add
Create a weekly route.

**Headers:** `Authorization: Bearer <token>` (admin only)

**Request Body:**
```json
{
  "collectorId": "...",
  "pincode": "800001",
  "dayOfWeek": "Monday",
  "time": "10:00"
}
```

**Response:**
```json
{
  "message": "Route created",
  "route": {...}
}
```

### GET /admin/routes
Get all routes.

**Headers:** `Authorization: Bearer <token>` (admin only)

### GET /admin/requests
Get all requests with filters.

**Headers:** `Authorization: Bearer <token>` (admin only)

**Query Params:**
- `pincode` (optional)
- `status` (optional)
- `date` (optional, format: YYYY-MM-DD)

**Response:**
```json
{
  "requests": [...],
  "total": 100,
  "pending": 20,
  "accepted": 30,
  "picked": 50
}
```

### GET /admin/users
Get all users.

**Headers:** `Authorization: Bearer <token>` (admin only)

**Response:**
```json
{
  "users": [...],
  "total": 50
}
```

### GET /admin/dashboard
Get dashboard analytics.

**Headers:** `Authorization: Bearer <token>` (admin only)

**Response:**
```json
{
  "totalUsers": 100,
  "totalRequests": 500,
  "requestsThisWeek": 50,
  "completed": 40,
  "pending": 10
}
```

