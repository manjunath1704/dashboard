# Quick Start Guide

## Running the Application

1. **Start the development server**:

   ```bash
   npm run dev
   ```

2. **Open your browser**:

   - Navigate to http://localhost:3000

3. **Login with demo credentials**:
   - Admin: admin@example.com / admin123
   - Manager: manager@example.com / manager123
   - Viewer: viewer@example.com / viewer123

## Testing Role-Based Access

### As Admin

1. Login with admin credentials
2. You'll be redirected to `/dashboard/admin`
3. You can manually navigate to `/dashboard/manager` and `/dashboard/viewer` (accessible)

### As Manager

1. Login with manager credentials
2. You'll be redirected to `/dashboard/manager`
3. Try navigating to `/dashboard/admin` (will be redirected back)
4. Navigate to `/dashboard/viewer` (accessible)

### As Viewer

1. Login with viewer credentials
2. You'll be redirected to `/dashboard/viewer`
3. Try navigating to `/dashboard/admin` or `/dashboard/manager` (will be redirected back)

## Architecture Overview

- **Frontend**: React with Next.js App Router
- **State Management**: Zustand (persistent auth state)
- **Authentication**: JWT tokens stored in HTTP-only cookies
- **Route Protection**: Next.js middleware validates all requests
- **API Routes**: RESTful endpoints for auth operations

## File Structure Highlights

```
Key Files:
├── middleware.ts                    # Route protection logic
├── store/authStore.ts              # Client-side auth state
├── lib/
│   ├── jwt.ts                      # JWT creation & verification
│   ├── password.ts                 # Password hashing
│   └── users.ts                    # User database (mock)
└── app/
    ├── api/auth/                   # Auth API endpoints
    ├── login/                      # Login page
    └── dashboard/                  # Protected dashboards
```

## Next Steps

1. Replace mock users with real database
2. Add user registration
3. Implement password reset
4. Add profile management
5. Implement refresh tokens
6. Add activity logging
