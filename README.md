# Dashboard - Next.js 16 Admin Panel

A modern, high-performance admin dashboard built with **Next.js 16**, **TypeScript**, **TailwindCSS**, and **ShadCN UI**. Features include JWT authentication, role-based access control, real-time WebSocket metrics, virtualized tables handling 10,000+ rows, and comprehensive Zustand state management.

![Dashboard Preview](https://via.placeholder.com/1200x630/3b82f6/ffffff?text=Dashboard+Preview)

## ✨ Features

### 🔐 Authentication & Authorization

- **JWT-based authentication** with httpOnly cookies
- **Role-based access control** (Admin, Manager, Viewer)
- **Protected routes** with middleware
- **Session timeout** tracking (30 minutes)
- **Remember me** functionality

### 📊 Real-time Metrics

- **WebSocket server** broadcasting metrics every 2 seconds
- **Live charts** using Recharts (CPU, Memory, Requests/Sec, Active Users, Response Time, Error Rate)
- **Auto-reconnect** with exponential backoff
- **Mock data fallback** for offline development

### 📋 Advanced Data Tables

- **TanStack Table v8** with virtualization
- **10,000+ rows** with smooth scrolling
- **Server-side pagination**, sorting, and filtering
- **Column visibility** controls
- **Row selection** with bulk actions
- **Sticky headers** and responsive design

### 🎨 UI & Theming

- **Dark/Light mode** with system preference detection
- **ShadCN UI** components
- **Framer Motion** animations
- **TailwindCSS v3** with custom animations
- **Skeleton loading** states with shimmer effects

### 🗂️ State Management

- **Zustand** for global state
- **5 specialized stores**: Auth, Theme, Filters, Table, Metrics
- **Selective persistence**: localStorage, sessionStorage, or none
- **Type-safe** with TypeScript

### 📱 Responsive & Accessible

- **Mobile-first** design
- **Accessible** components
- **SEO optimized** with metadata and OpenGraph tags
- **PWA ready** with manifest.json

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm
- **Git**

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/dashboard.git
   cd dashboard
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

### Default Login Credentials

```
Email: admin@example.com
Password: admin123
Role: Admin
```

Other test accounts:

- Manager: `manager@example.com` / `manager123`
- Viewer: `viewer@example.com` / `viewer123`

---

## 📁 Project Structure

```
dashboard/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── auth/                 # Authentication endpoints
│   │   │   ├── login/           # POST /api/auth/login
│   │   │   ├── logout/          # POST /api/auth/logout
│   │   │   └── me/              # GET /api/auth/me
│   │   ├── metrics/             # GET /api/metrics
│   │   └── users/               # User CRUD endpoints
│   ├── dashboard/               # Dashboard page
│   ├── login/                   # Login page
│   ├── settings/                # Settings page
│   ├── users/                   # Users table page
│   ├── layout.tsx               # Root layout with metadata
│   └── globals.css              # Global styles
├── components/                   # React components
│   ├── ui/                      # ShadCN UI components
│   ├── animations.tsx           # Framer Motion wrappers
│   ├── DashboardShell.tsx       # Layout wrapper
│   ├── MetricsChart.tsx         # Chart components
│   ├── PageSkeletons.tsx        # Loading skeletons
│   ├── ShimmerLoading.tsx       # Shimmer effects
│   ├── Sidebar.tsx              # Navigation sidebar
│   ├── TopNavbar.tsx            # Top navigation
│   └── UsersTable.tsx           # Virtualized table
├── hooks/                       # Custom React hooks
│   └── useWebSocket.ts          # WebSocket connection
├── lib/                         # Utility functions
│   ├── auth.ts                  # JWT utilities
│   ├── db.ts                    # Mock database
│   └── websocket.ts             # WebSocket server utils
├── store/                       # Zustand stores
│   ├── authStore.ts             # Authentication state
│   ├── filtersStore.ts          # Table filters
│   ├── metricsStore.ts          # Real-time metrics
│   ├── tableStore.ts            # Table state
│   └── themeStore.ts            # Theme preferences
├── types/                       # TypeScript types
│   ├── api.ts                   # API types
│   ├── auth.ts                  # Auth types
│   └── table.ts                 # Table types
├── public/                      # Static assets
│   ├── icon.svg                 # App icon
│   └── manifest.json            # PWA manifest
├── server.js                    # Custom Node.js server with WebSocket
├── middleware.ts                # Next.js middleware for auth
├── tailwind.config.ts           # TailwindCSS configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies
```

---

## 🛠️ Technology Stack

### Core

- **Next.js 16.0.3** - React framework with App Router
- **React 19.2.0** - UI library
- **TypeScript 5** - Type safety

### Styling

- **TailwindCSS 3.4.18** - Utility-first CSS
- **ShadCN UI** - Accessible component library
- **Framer Motion** - Animation library
- **Lucide Icons** - Icon library

### State & Data

- **Zustand 5.0.8** - State management
- **TanStack Table 8.21.3** - Headless table library
- **TanStack Virtual 3.13.12** - Row virtualization
- **Recharts 3.5.0** - Chart library

### Backend

- **jose 6.1.2** - JWT library
- **bcryptjs** - Password hashing
- **ws 8.18.0** - WebSocket server

### Dev Tools

- **ESLint** - Code linting
- **Autoprefixer** - CSS vendor prefixes

---

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/dashboard.git
   git push -u origin main
   ```

2. **Deploy on Vercel**

   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect Next.js and deploy

3. **Note on WebSocket**
   - WebSocket won't work on Vercel's serverless environment
   - Dashboard will use mock data fallback automatically
   - For production WebSocket, deploy separately (see below)

### WebSocket Server (Separate Deployment)

Since Vercel doesn't support WebSocket, deploy the WebSocket server separately:

**Option 1: Railway**

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

**Option 2: Render**

1. Create `render.yaml`:

```yaml
services:
  - type: web
    name: dashboard-ws
    env: node
    buildCommand: npm install
    startCommand: node server.js
```

2. Connect GitHub repo to Render

**Option 3: Fly.io**

```bash
# Install flyctl
# https://fly.io/docs/hands-on/install-flyctl/

# Deploy
flyctl launch
flyctl deploy
```

### Environment Variables

Create `.env.local` for local development:

```env
# JWT Secret (required)
JWT_SECRET=your-super-secret-key-change-this-in-production

# WebSocket URL (production only)
NEXT_PUBLIC_WS_URL=wss://your-ws-server.railway.app/api/ws

# App URL (production)
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

In Vercel Dashboard:

1. Go to Settings > Environment Variables
2. Add `JWT_SECRET` with a secure random string
3. Add `NEXT_PUBLIC_WS_URL` if using separate WebSocket server

---

## 📝 Scripts

```json
{
  "dev": "node server.js", // Development with WebSocket
  "build": "next build", // Production build
  "start": "NODE_ENV=production node server.js", // Production start
  "lint": "eslint" // Lint code
}
```

---

## 📖 Documentation

Comprehensive guides are available in the project:

- **[AUTH_README.md](./AUTH_README.md)** - Authentication system
- **[QUICKSTART.md](./QUICKSTART.md)** - Quick setup guide
- **[LOADING_STATES_GUIDE.md](./LOADING_STATES_GUIDE.md)** - Loading states & skeletons
- **[WEBSOCKET_METRICS_GUIDE.md](./WEBSOCKET_METRICS_GUIDE.md)** - Real-time metrics
- **[ZUSTAND_STORES_GUIDE.md](./ZUSTAND_STORES_GUIDE.md)** - State management

---

## 🎨 Customization

### Theme Colors

Edit `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      primary: '#3b82f6',  // Change primary color
      // ... other colors
    }
  }
}
```

### Adding New Pages

1. Create `app/my-page/page.tsx`
2. Add to sidebar in `components/Sidebar.tsx`
3. Add route protection in `middleware.ts` if needed

### Adding Zustand Store

See [ZUSTAND_STORES_GUIDE.md](./ZUSTAND_STORES_GUIDE.md) for detailed instructions.

---

## 🧪 Testing

```bash
# Type checking
npx tsc --noEmit

# Linting
npm run lint

# Build test
npm run build
```

---

## 📊 Performance

- **First Load JS**: ~150KB (gzipped)
- **Lighthouse Score**: 95+ (target)
- **Table Performance**: 10,000+ rows at 60fps

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [ShadCN UI](https://ui.shadcn.com/)
- [TailwindCSS](https://tailwindcss.com/)
- [TanStack Table](https://tanstack.com/table)
- [Recharts](https://recharts.org/)
- [Zustand](https://zustand-demo.pmnd.rs/)
- [Framer Motion](https://www.framer.com/motion/)

---

**Built with ❤️ using Next.js 16**
