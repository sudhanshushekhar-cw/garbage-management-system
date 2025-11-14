# UI Mockups & Wireframes

## Text-Based Wireframes

### 1. User Login Page
```
┌─────────────────────────────────────┐
│                                     │
│         Garbage Management          │
│                                     │
│  ┌───────────────────────────────┐  │
│  │  Email: [________________]     │  │
│  │  Password: [______________]  │  │
│  │                               │  │
│  │  [    Sign In Button    ]     │  │
│  │                               │  │
│  │  Create account | Collector   │  │
│  │  Login | Admin Login          │  │
│  └───────────────────────────────┘  │
│                                     │
└─────────────────────────────────────┘
```

### 2. User Dashboard
```
┌─────────────────────────────────────────────────────────────┐
│  Header: User Dashboard | Welcome, John | [Logout]         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  [🗑️ Dustbin Full? Request Pickup] (Large Button)          │
│                                                             │
│  ┌──────────────────────────┐  ┌──────────────────────┐   │
│  │  My Pickup Requests      │  │  Weekly Schedule     │   │
│  ├──────────────────────────┤  ├──────────────────────┤   │
│  │                          │  │  Monday: 10:00 AM    │   │
│  │  Request #12345          │  │  Collector: John    │   │
│  │  Status: [Accepted]      │  │                      │   │
│  │  Collector: Mike         │  │  Wednesday: 2:00 PM  │   │
│  │  ETA: 10:00 AM           │  │  Collector: Sarah    │   │
│  │                          │  │                      │   │
│  │  Request #12344          │  │  Friday: 9:00 AM     │   │
│  │  Status: [Picked]        │  │  Collector: Mike     │   │
│  │  Picked at: 09:30 AM     │  │                      │   │
│  │                          │  │                      │   │
│  └──────────────────────────┘  └──────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 3. Collector Dashboard
```
┌─────────────────────────────────────────────────────────────┐
│  Header: Collector Dashboard | Mike | Pincodes: 800001,     │
│  800002 | [Logout]                                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────────────┐  ┌──────────────────────┐   │
│  │  Pending Requests (3)   │  │  Weekly Routes       │   │
│  ├──────────────────────────┤  ├──────────────────────┤   │
│  │                          │  │  Monday: 10:00 AM    │   │
│  │  John Doe                │  │  Pincode: 800001     │   │
│  │  Phone: 123-456-7890     │  │                      │   │
│  │  Pincode: 800001         │  │  Wednesday: 2:00 PM  │   │
│  │  [ETA: ____]             │  │  Pincode: 800002     │   │
│  │  [Accept Request]        │  │                      │   │
│  │                          │  │  Friday: 9:00 AM     │   │
│  │  Jane Smith              │  │  Pincode: 800001     │   │
│  │  Phone: 987-654-3210     │  │                      │   │
│  │  Pincode: 800002         │  │                      │   │
│  │  Status: [Accepted]      │  │                      │   │
│  │  [Mark as Picked]        │  │                      │   │
│  │                          │  │                      │   │
│  └──────────────────────────┘  └──────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 4. Admin Dashboard
```
┌─────────────────────────────────────────────────────────────┐
│  Header: Admin Dashboard | admin@example.com | [Logout]    │
├─────────────────────────────────────────────────────────────┤
│  [Dashboard] [Collectors] [Routes] [Requests] [Users]      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ Total    │  │ Total    │  │ This    │  │Completed│  │
│  │ Users    │  │ Requests │  │ Week    │  │          │  │
│  │   150    │  │   500    │  │   50    │  │   450    │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
│                                                             │
│  Collectors Tab:                                            │
│  [+ Add Collector]                                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Name    │ Email        │ Phone      │ Pincodes │ Actions│ │
│  ├──────────────────────────────────────────────────────┤  │
│  │ Mike    │ mike@...     │ 123-456    │ 800001   │ Delete │ │
│  │ Sarah   │ sarah@...    │ 987-654    │ 800002   │ Delete │ │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  Routes Tab:                                                │
│  [+ Add Route]                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Collector │ Pincode │ Day      │ Time  │            │  │
│  ├──────────────────────────────────────────────────────┤  │
│  │ Mike      │ 800001  │ Monday   │ 10:00 │            │  │
│  │ Sarah     │ 800002  │ Wednesday│ 14:00 │            │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Design Principles

### Color Scheme
- **Primary (User)**: Blue (#2563EB)
- **Primary (Collector)**: Green (#16A34A)
- **Primary (Admin)**: Purple (#9333EA)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)
- **Background**: Gray-50 (#F9FAFB)
- **Cards**: White (#FFFFFF)

### Typography
- **Headings**: Bold, 2xl-3xl
- **Body**: Regular, base size
- **Labels**: Medium, sm size
- **Font Family**: System default (San Francisco, Segoe UI, etc.)

### Components

**Buttons:**
- Primary: Solid background, white text
- Secondary: Border, colored text
- Hover: Darker shade
- Disabled: 50% opacity

**Cards:**
- White background
- Rounded corners (lg)
- Shadow (md)
- Padding: 6 (1.5rem)

**Forms:**
- Input fields: Border, rounded, focus ring
- Labels: Above inputs, small, gray
- Error messages: Red background, border

**Status Badges:**
- Pending: Yellow
- Accepted: Blue
- Picked: Green
- Rounded-full, small text

### Mobile Responsiveness

- **Breakpoints:**
  - Mobile: < 640px (single column)
  - Tablet: 640px - 1024px (2 columns)
  - Desktop: > 1024px (3 columns)

- **Mobile Adaptations:**
  - Stack cards vertically
  - Full-width buttons
  - Hamburger menu (if needed)
  - Touch-friendly tap targets (min 44px)

### User Experience

1. **Loading States**: Show spinners/loading text during API calls
2. **Error Handling**: Display clear error messages
3. **Success Feedback**: Show confirmation messages
4. **Auto-refresh**: Poll for updates (10s for users, 5s for collectors)
5. **Form Validation**: Real-time validation with helpful messages
6. **Navigation**: Clear breadcrumbs and back buttons

