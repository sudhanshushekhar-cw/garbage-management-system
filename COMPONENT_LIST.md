# React Component List & Responsibilities

## Authentication Components

### 1. LoginUser (`components/auth/LoginUser.js`)
**Purpose**: User login page
**Responsibilities**:
- Display login form (email, password)
- Handle user authentication
- Redirect to user dashboard on success
- Show error messages
- Link to registration and other login pages

**Props**: None
**State**: 
- formData (email, password)
- error, loading

---

### 2. RegisterUser (`components/auth/RegisterUser.js`)
**Purpose**: User registration page
**Responsibilities**:
- Display registration form (name, email, phone, password, pincode)
- Validate input
- Create new user account
- Auto-login after registration
- Redirect to dashboard

**Props**: None
**State**:
- formData (all fields)
- error, loading

---

### 3. LoginCollector (`components/auth/LoginCollector.js`)
**Purpose**: Collector login page
**Responsibilities**:
- Display login form for collectors
- Authenticate collector
- Redirect to collector dashboard
- Link to other login pages

**Props**: None
**State**: Same as LoginUser

---

### 4. LoginAdmin (`components/auth/LoginAdmin.js`)
**Purpose**: Admin login page
**Responsibilities**:
- Display admin login form
- Authenticate admin
- Redirect to admin dashboard
- Link to other login pages

**Props**: None
**State**: Same as LoginUser

---

## User Components

### 5. UserDashboard (`components/user/UserDashboard.js`)
**Purpose**: Main user interface after login
**Responsibilities**:
- Display user information
- Show "Request Pickup" button
- Display pickup request form (with optional photo URL)
- List all user's requests with status
- Show weekly schedule for user's pincode
- Auto-refresh requests every 10 seconds
- Handle logout

**Props**: None
**State**:
- requests (array)
- weeklyRoute (array)
- showRequestForm (boolean)
- photoUrl (string)
- loading, error

**Features**:
- Status badges (Pending/Accepted/Picked)
- Request details (ID, collector, ETA, timestamps)
- Weekly schedule display

---

## Collector Components

### 6. CollectorDashboard (`components/collector/CollectorDashboard.js`)
**Purpose**: Main collector interface
**Responsibilities**:
- Display collector info and assigned pincodes
- Show pending requests for assigned pincodes
- Allow accepting requests with ETA
- Allow marking requests as picked
- Display weekly routes
- Auto-refresh pending requests every 5 seconds
- Handle logout

**Props**: None
**State**:
- pendingRequests (array)
- routes (array)
- loading (object for per-request loading)
- eta (object for per-request ETA input)

**Features**:
- Accept button with ETA input
- Mark as picked button
- Request details (user info, pincode, timestamp)
- Weekly route schedule

---

## Admin Components

### 7. AdminDashboard (`components/admin/AdminDashboard.js`)
**Purpose**: Main admin control panel
**Responsibilities**:
- Display dashboard analytics (users, requests, stats)
- Manage collectors (create, view, delete)
- Manage weekly routes (create, view)
- View all requests with filters
- View all users
- Tab-based navigation
- Handle logout

**Props**: None
**State**:
- activeTab (string)
- stats (object)
- collectors (array)
- routes (array)
- requests (array)
- users (array)
- showCollectorForm (boolean)
- showRouteForm (boolean)
- collectorForm (object)
- routeForm (object)
- loading, error

**Tabs**:
1. **Dashboard**: Analytics cards (total users, requests, weekly stats, completed)
2. **Collectors**: Table with create/delete functionality
3. **Routes**: Table with create functionality
4. **Requests**: Table with all requests
5. **Users**: Table with all users

**Features**:
- Create collector form (name, email, phone, password, pincodes)
- Create route form (collector, pincode, day, time)
- Delete collector with confirmation
- Statistics display

---

## Shared Components

### 8. AuthContext (`context/AuthContext.js`)
**Purpose**: Global authentication state management
**Responsibilities**:
- Store current user/collector/admin
- Provide login/logout functions
- Persist auth state in localStorage
- Provide auth state to all components

**Exports**:
- AuthContext (React Context)
- AuthProvider (Provider component)
- useAuth hook

---

## Service Layer

### 9. API Service (`services/api.js`)
**Purpose**: Centralized API communication
**Responsibilities**:
- Configure axios instance
- Add JWT token to requests automatically
- Export all API functions
- Handle base URL configuration

**Functions**:
- Auth: registerUser, loginUser, loginCollector, loginAdmin
- User: createRequest, getMyRequests, getWeeklyRoute
- Collector: getPendingRequests, acceptRequest, markAsPicked, getCollectorRoutes
- Admin: createCollector, getCollectors, updateCollector, deleteCollector, createRoute, getRoutes, getRequests, getUsers, getDashboard

---

## App Structure

### 10. App (`App.js`)
**Purpose**: Main application router
**Responsibilities**:
- Set up React Router
- Define all routes
- Implement protected routes
- Role-based route access
- Wrap app with AuthProvider

**Routes**:
- `/` → Redirect to login
- `/login-user` → LoginUser
- `/register-user` → RegisterUser
- `/login-collector` → LoginCollector
- `/login-admin` → LoginAdmin
- `/user/dashboard` → UserDashboard (protected, user only)
- `/collector/dashboard` → CollectorDashboard (protected, collector only)
- `/admin/dashboard` → AdminDashboard (protected, admin only)

**ProtectedRoute Component**:
- Checks authentication
- Checks role authorization
- Redirects if unauthorized

---

## Component Hierarchy

```
App
├── AuthProvider (Context)
│   ├── Router
│   │   ├── LoginUser
│   │   ├── RegisterUser
│   │   ├── LoginCollector
│   │   ├── LoginAdmin
│   │   ├── ProtectedRoute
│   │   │   ├── UserDashboard
│   │   │   ├── CollectorDashboard
│   │   │   └── AdminDashboard
│   │   └── (other routes)
│   └── (all components can use useAuth hook)
└── API Service (used by all components)
```

---

## Data Flow

1. **Authentication Flow**:
   - User submits login form
   - API call via service
   - Token stored in localStorage
   - User data stored in context
   - Redirect to dashboard

2. **Request Creation Flow**:
   - User clicks "Request Pickup"
   - Form submission
   - API call creates request
   - Backend assigns collector (if available)
   - Request appears in user's list
   - Request appears in collector's pending list

3. **Request Processing Flow**:
   - Collector sees pending request
   - Collector accepts (with optional ETA)
   - Status changes to "Accepted"
   - User sees updated status (via polling)
   - Collector marks as picked
   - Status changes to "Picked"
   - User sees final status

4. **Admin Management Flow**:
   - Admin creates collector
   - Collector assigned to pincodes
   - Admin creates weekly routes
   - Routes visible to collector
   - Routes visible to users (by pincode)

---

## Styling

All components use **Tailwind CSS** utility classes:
- Responsive design (mobile-first)
- Consistent spacing and colors
- Modern UI with shadows and rounded corners
- Accessible form elements
- Status badges with color coding

