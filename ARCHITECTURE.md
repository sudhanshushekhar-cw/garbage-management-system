# System Architecture & Database Schema

## Database Schema (Mongoose Models)

### 1. User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  phone: String (required),
  passwordHash: String (required),
  pincode: String (required),
  role: "user" (default)
}
```

### 2. Collector Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  phone: String (required),
  passwordHash: String (required),
  assignedPincodes: [String] (required),
  role: "collector" (default)
}
```

### 3. PickupRequest Model
```javascript
{
  userId: ObjectId (ref: User, required),
  userName: String (required),
  userPhone: String,
  pincode: String (required),
  collectorId: ObjectId (ref: Collector),
  status: String (enum: ["Pending", "Accepted", "Picked"], default: "Pending"),
  photoUrl: String (optional),
  createdAt: Date (default: now),
  acceptedAt: Date,
  pickedAt: Date,
  eta: String (optional)
}
```

### 4. WeeklyRoute Model
```javascript
{
  collectorId: ObjectId (ref: Collector, required),
  pincode: String (required),
  dayOfWeek: String (required, enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]),
  time: String (required, format: "HH:MM")
}
```

### 5. Admin Model
```javascript
{
  email: String (required, unique),
  passwordHash: String (required),
  role: "admin" (default)
}
```

## System Flow

### User Request Flow
1. User registers/login → JWT token issued
2. User creates pickup request → Backend finds collector by pincode
3. Request appears in collector's pending list
4. Collector accepts → Status: "Accepted"
5. Collector marks as picked → Status: "Picked"
6. User sees updated status via polling

### Collector Assignment Flow
1. Admin creates collector with assigned pincodes
2. When user creates request, system queries: `Collector.find({ assignedPincodes: user.pincode })`
3. Request is assigned to matching collector(s)
4. Collector sees only requests for their pincodes

### Weekly Route Flow
1. Admin creates route entries (collectorId, pincode, dayOfWeek, time)
2. Collector views their weekly schedule
3. User can view typical pickup schedule for their pincode

## Security

- JWT tokens for authentication
- Password hashing with bcrypt
- Role-based middleware for route protection
- Input validation on all endpoints

## Technology Stack

- **Frontend**: React 18, React Router, Axios, Tailwind CSS
- **Backend**: Node.js, Express, Mongoose, JWT, bcrypt
- **Database**: MongoDB
- **Deployment**: Vercel/Netlify (frontend), Render/Heroku (backend)

