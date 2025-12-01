# Role-Based Authentication Dashboard

A Next.js application with JWT-based authentication and role-based access control.

## Features

- **JWT Authentication**: Secure token-based authentication using jose library
- **Role-Based Access Control**: Three roles with different permissions (Admin, Manager, Viewer)
- **Protected Routes**: Middleware-based route protection
- **State Management**: Zustand for client-side auth state
- **TypeScript**: Full type safety throughout the application

## User Roles

### Admin

- Full system access
- Can access all dashboards
- User management capabilities

### Manager

- Team and project management
- Can access manager and viewer dashboards

### Viewer

- Read-only access
- Can only view reports and data

## Demo Credentials

```
Admin:
  Email: admin@example.com
  Password: admin123

Manager:
  Email: manager@example.com
  Password: manager123

Viewer:
  Email: viewer@example.com
  Password: viewer123
```

## Project Structure

```
dashboard/
├── app/
│   ├── api/
│   │   └── auth/
│   │       ├── login/route.ts      # Login endpoint
│   │       ├── logout/route.ts     # Logout endpoint
│   │       └── me/route.ts         # Get current user
│   ├── dashboard/
│   │   ├── admin/page.tsx          # Admin dashboard
│   │   ├── manager/page.tsx        # Manager dashboard
│   │   ├── viewer/page.tsx         # Viewer dashboard
│   │   └── page.tsx                # Dashboard router
│   ├── login/page.tsx              # Login page
│   └── page.tsx                    # Home page
├── components/
│   └── DashboardLayout.tsx         # Reusable dashboard layout
├── lib/
│   ├── jwt.ts                      # JWT utilities
│   ├── password.ts                 # Password hashing
│   └── users.ts                    # User data & access control
├── store/
│   └── authStore.ts                # Zustand auth store
├── types/
│   ├── auth.ts                     # Auth-related types
│   └── index.ts                    # Type exports
├── middleware.ts                   # Route protection middleware
└── .env.local                      # Environment variables
```

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Set up environment variables**:

   - Copy `.env.local` and update the JWT_SECRET
   - Generate a secure secret: `openssl rand -base64 32`

3. **Run the development server**:

   ```bash
   npm run dev
   ```

4. **Open your browser**:
   - Navigate to `http://localhost:3000`
   - Click "Sign In" and use one of the demo credentials

## How It Works

### Authentication Flow

1. User submits credentials on `/login`
2. Server validates credentials and creates JWT token
3. Token is stored in HTTP-only cookie
4. Client-side Zustand store manages auth state
5. Middleware validates token on protected routes
6. User is redirected based on their role

### Route Protection

The middleware (`middleware.ts`) intercepts all requests and:

- Allows public routes (/, /login)
- Validates JWT token for protected routes
- Checks user role against required role
- Redirects to appropriate dashboard or login page

### Role Hierarchy

```
Admin (3) > Manager (2) > Viewer (1)
```

Higher roles can access lower role dashboards, but not vice versa.

## API Endpoints

- `POST /api/auth/login` - Authenticate user
- `POST /api/auth/logout` - Clear auth session
- `GET /api/auth/me` - Get current user info

## Security Features

- ✅ HTTP-only cookies (prevents XSS)
- ✅ Password hashing with bcrypt
- ✅ JWT with expiration (7 days)
- ✅ Middleware-based route protection
- ✅ Role-based access control
- ✅ Secure password verification

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State Management**: Zustand
- **Authentication**: jose (JWT), bcryptjs
- **Node**: v21.6.2

## Production Deployment

Before deploying to production:

1. **Change JWT Secret**: Generate a strong secret key
2. **Use Real Database**: Replace mock users with actual database
3. **Enable HTTPS**: Ensure secure cookie transmission
4. **Add Rate Limiting**: Protect against brute force attacks
5. **Implement Refresh Tokens**: For better security
6. **Add Password Reset**: Email-based password recovery
7. **Enable MFA**: Multi-factor authentication for admins

## License

MIT
