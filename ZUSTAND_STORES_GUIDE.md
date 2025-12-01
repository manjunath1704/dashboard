# Zustand Global State Management Guide

## Overview

This project uses Zustand for global state management with selective persistence. Different stores handle different concerns: theme, authentication, filters, table state, and real-time metrics.

---

## 🗂️ Store Architecture

### Store Types & Persistence Strategy

| Store            | Purpose                       | Storage        | Persistence | Why                                        |
| ---------------- | ----------------------------- | -------------- | ----------- | ------------------------------------------ |
| **authStore**    | User authentication & session | localStorage   | ✅ Partial  | Persist user & session, not loading states |
| **themeStore**   | Theme preferences             | localStorage   | ✅ Full     | Remember theme across sessions             |
| **filtersStore** | Table filter values           | sessionStorage | ✅ Full     | Reset filters on new session               |
| **tableStore**   | Pagination, sorting, columns  | localStorage   | ✅ Partial  | Remember preferences, not selections       |
| **metricsStore** | Real-time metrics data        | None           | ❌ None     | Live data, no persistence needed           |

---

## 📚 Store Details

### 1. **authStore** (`store/authStore.ts`)

Manages user authentication, session tracking, and user state.

**State:**

```typescript
{
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  sessionTimeout: number | null;
  lastActivity: number | null;
  rememberMe: boolean;
  error: string | null;
}
```

**Actions:**

- `login(email, password)` - Authenticate user
- `logout()` - Clear user session
- `setUser(user)` - Set user manually
- `checkAuth()` - Verify authentication status
- `updateActivity()` - Update last activity timestamp
- `checkSessionTimeout()` - Check if session expired (30 min)
- `setRememberMe(remember)` - Set remember me preference
- `setError(error)` - Set error message
- `clearError()` - Clear error message

**Persistence:**

```typescript
{
  name: 'auth-storage',
  storage: localStorage,
  partialize: (state) => ({
    user: state.user,
    isAuthenticated: state.isAuthenticated,
    lastActivity: state.lastActivity,
    rememberMe: state.rememberMe,
  }),
}
```

**Usage:**

```typescript
import { useAuthStore } from "@/store/authStore";

function Component() {
  const { user, login, logout, checkSessionTimeout } = useAuthStore();

  // Check session timeout on mount
  useEffect(() => {
    if (checkSessionTimeout()) {
      logout();
    }
  }, []);

  return <div>Welcome {user?.name}</div>;
}
```

---

### 2. **themeStore** (`store/themeStore.ts`)

Manages application theme (light/dark/system).

**State:**

```typescript
{
  theme: "light" | "dark" | "system";
  resolvedTheme: "light" | "dark";
}
```

**Actions:**

- `setTheme(theme)` - Set theme and apply to DOM
- `setResolvedTheme(theme)` - Set resolved theme
- `toggleTheme()` - Toggle between light and dark

**Persistence:**

```typescript
{
  name: 'theme-storage',
  storage: localStorage,
  partialize: (state) => ({ theme: state.theme }),
}
```

**Usage:**

```typescript
import { useThemeStore } from "@/store/themeStore";

function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <button onClick={toggleTheme}>{theme === "dark" ? "☀️" : "🌙"}</button>
  );
}
```

---

### 3. **filtersStore** (`store/filtersStore.ts`)

Manages table filter values with session-based persistence.

**State:**

```typescript
{
  filters: {
    search: string;
    role: string;
    status: string;
    department: string;
  }
}
```

**Actions:**

- `setFilters(filters)` - Update multiple filters
- `setFilter(key, value)` - Update single filter
- `resetFilters()` - Clear all filters
- `hasActiveFilters()` - Check if any filters are active

**Persistence:**

```typescript
{
  name: 'filters-storage',
  storage: sessionStorage, // Clears on tab close
  partialize: (state) => ({ filters: state.filters }),
}
```

**Usage:**

```typescript
import { useFiltersStore } from "@/store/filtersStore";

function FilterPanel() {
  const { filters, setFilter, resetFilters, hasActiveFilters } =
    useFiltersStore();

  return (
    <div>
      <input
        value={filters.search}
        onChange={(e) => setFilter("search", e.target.value)}
      />
      {hasActiveFilters() && (
        <button onClick={resetFilters}>Clear Filters</button>
      )}
    </div>
  );
}
```

---

### 4. **tableStore** (`store/tableStore.ts`)

Manages table state including pagination, sorting, selection, and column visibility.

**State:**

```typescript
{
  pagination: { pageIndex: number; pageSize: number };
  sorting: Array<{ id: string; desc: boolean }>;
  rowSelection: { [key: string]: boolean };
  columnVisibility: { [key: string]: boolean };
}
```

**Actions:**

**Pagination:**

- `setPagination(pagination)` - Set full pagination state
- `setPageIndex(index)` - Set current page
- `setPageSize(size)` - Set page size (resets to page 0)
- `resetPagination()` - Reset to defaults

**Sorting:**

- `setSorting(sorting)` - Set sorting state
- `addSort(columnId, desc)` - Add/update column sort
- `removeSort(columnId)` - Remove column sort
- `resetSorting()` - Clear all sorting

**Row Selection:**

- `setRowSelection(selection)` - Set selection state
- `toggleRowSelection(rowId)` - Toggle single row
- `toggleAllRowsSelection(rowIds)` - Toggle all rows
- `clearRowSelection()` - Clear selection
- `getSelectedRowCount()` - Get count of selected rows

**Column Visibility:**

- `setColumnVisibility(visibility)` - Set visibility state
- `toggleColumnVisibility(columnId)` - Toggle column

**Global:**

- `resetTableState()` - Reset all table state

**Persistence:**

```typescript
{
  name: 'table-storage',
  storage: localStorage,
  partialize: (state) => ({
    pagination: state.pagination,
    sorting: state.sorting,
    columnVisibility: state.columnVisibility,
    // rowSelection NOT persisted
  }),
}
```

**Usage:**

```typescript
import { useTableStore } from "@/store/tableStore";

function DataTable() {
  const {
    pagination,
    setPageIndex,
    sorting,
    setSorting,
    rowSelection,
    toggleRowSelection,
  } = useTableStore();

  return <table>{/* Use state in TanStack Table */}</table>;
}
```

---

### 5. **metricsStore** (`store/metricsStore.ts`)

Manages real-time metrics data without persistence (live data only).

**State:**

```typescript
{
  currentMetrics: RealtimeMetrics | null;
  metricsHistory: RealtimeMetrics[];
  isConnected: boolean;
  error: string | null;
  maxHistoryLength: number;
}
```

**Actions:**

- `setCurrentMetrics(metrics)` - Set current metrics
- `addMetricsToHistory(metrics)` - Add to history (auto-trim)
- `setMetricsHistory(history)` - Replace history
- `clearMetricsHistory()` - Clear all history
- `setIsConnected(connected)` - Set connection status
- `setError(error)` - Set error message
- `setMaxHistoryLength(length)` - Set max history size
- `getLatestMetric(key)` - Get latest value for metric
- `getAverageMetric(key)` - Get average value for metric
- `getMetricTrend(key)` - Get trend: 'up' | 'down' | 'stable'

**No Persistence** - Metrics are live data and shouldn't persist.

**Usage:**

```typescript
import { useMetricsStore } from "@/store/metricsStore";

function MetricsDashboard() {
  const {
    currentMetrics,
    metricsHistory,
    isConnected,
    addMetricsToHistory,
    getMetricTrend,
  } = useMetricsStore();

  // When new metrics arrive from WebSocket
  useEffect(() => {
    if (newMetrics) {
      addMetricsToHistory(newMetrics);
    }
  }, [newMetrics]);

  const cpuTrend = getMetricTrend("cpu");

  return (
    <div>
      <div>
        CPU: {currentMetrics?.cpu}% {cpuTrend}
      </div>
    </div>
  );
}
```

---

## 🎯 Best Practices

### 1. **Selective Persistence**

Only persist what needs to survive page reloads:

```typescript
// ✅ Good - Only persist user data, not loading states
partialize: (state) => ({
  user: state.user,
  isAuthenticated: state.isAuthenticated,
});

// ❌ Bad - Persisting transient state
partialize: (state) => ({
  ...state, // Includes isLoading, error, etc.
});
```

### 2. **Choose Right Storage**

- **localStorage**: User preferences, settings (survives tab close)
- **sessionStorage**: Temporary filters, search (clears on tab close)
- **No storage**: Live data, real-time metrics

### 3. **Avoid Over-fetching**

Use selectors to prevent unnecessary re-renders:

```typescript
// ✅ Good - Only subscribes to user
const user = useAuthStore((state) => state.user);

// ❌ Bad - Re-renders on any auth state change
const { user } = useAuthStore();
```

### 4. **Computed Values**

Use getter functions for derived state:

```typescript
// In store
getSelectedRowCount: () => Object.keys(get().rowSelection).length,

// In component
const count = useTableStore((state) => state.getSelectedRowCount());
```

### 5. **Reset on Logout**

Clear sensitive data when logging out:

```typescript
logout: async () => {
  await fetch('/api/auth/logout', { method: 'POST' });
  set({
    user: null,
    isAuthenticated: false,
    lastActivity: null,
    sessionTimeout: null,
  });
},
```

---

## 🔄 Integration Examples

### UsersTable with Stores

```typescript
import { useTableStore } from "@/store/tableStore";
import { useFiltersStore } from "@/store/filtersStore";

function UsersTable() {
  const { pagination, sorting, rowSelection } = useTableStore();
  const { filters } = useFiltersStore();

  const table = useReactTable({
    state: { pagination, sorting, rowSelection },
    // ... rest of config
  });

  return <table>...</table>;
}
```

### Dashboard with Metrics

```typescript
import { useMetricsStore } from "@/store/metricsStore";
import { useWebSocket } from "@/hooks/useWebSocket";

function Dashboard() {
  const { addMetricsToHistory, setIsConnected, metricsHistory } =
    useMetricsStore();
  const { metrics, isConnected } = useWebSocket(wsUrl);

  useEffect(() => {
    setIsConnected(isConnected);
    if (metrics) {
      addMetricsToHistory(metrics);
    }
  }, [metrics, isConnected]);

  return <MetricsChart data={metricsHistory} />;
}
```

### Theme Toggle

```typescript
import { useThemeStore } from "@/store/themeStore";

function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <button onClick={toggleTheme}>
      {theme === "dark" ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
```

---

## 📊 Storage Summary

```
localStorage:
├── auth-storage          # User, session, preferences
├── theme-storage         # Theme preference
└── table-storage         # Pagination, sorting, columns

sessionStorage:
└── filters-storage       # Table filters (cleared on tab close)

No Storage:
└── metricsStore          # Real-time metrics (live data only)
```

---

## 🎓 Advanced Patterns

### Middleware Composition

```typescript
import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";

const useStore = create(
  devtools(
    persist(
      (set) => ({
        // state
      }),
      { name: "storage-name" }
    )
  )
);
```

### Immer for Complex Updates

```typescript
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

const useStore = create(
  immer((set) => ({
    nested: { deep: { value: 0 } },
    increment: () =>
      set((state) => {
        state.nested.deep.value++;
      }),
  }))
);
```

### Subscriptions

```typescript
// Subscribe to specific state changes
const unsub = useAuthStore.subscribe(
  (state) => state.user,
  (user) => console.log("User changed:", user)
);

// Cleanup
unsub();
```

---

## ✅ Implementation Checklist

- [x] Create themeStore with localStorage
- [x] Enhance authStore with session management
- [x] Create filtersStore with sessionStorage
- [x] Create tableStore with selective persistence
- [x] Create metricsStore without persistence
- [x] Document all stores and usage patterns
- [ ] Integrate stores into components
- [ ] Add DevTools for debugging
- [ ] Test persistence across page reloads
- [ ] Test session timeout logic

---

## 🎊 Summary

**5 Zustand Stores Created:**

✅ **authStore** - Authentication & session (localStorage, partial)  
✅ **themeStore** - Theme preferences (localStorage, full)  
✅ **filtersStore** - Table filters (sessionStorage, full)  
✅ **tableStore** - Table state (localStorage, partial)  
✅ **metricsStore** - Real-time metrics (no storage)

**Key Features:**

- Selective persistence with `partialize`
- Different storage types (localStorage, sessionStorage, none)
- Type-safe with TypeScript
- Computed getters for derived state
- Session timeout tracking
- Error handling built-in
- Optimized for performance

**Developer Experience:**

- Simple API
- No prop drilling
- Easy testing
- DevTools compatible
- Well-documented patterns
