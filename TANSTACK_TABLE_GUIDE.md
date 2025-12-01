# TanStack Table Integration Guide

## Overview

This project integrates **TanStack Table v8** with **TanStack Virtual** to provide a high-performance, virtualized data table capable of handling 10,000+ rows with smooth scrolling and comprehensive features.

## Features

✅ **Column Definitions** - Fully typed columns with custom rendering  
✅ **Server-side Sorting** - Multi-column sorting with visual indicators  
✅ **Server-side Pagination** - Efficient pagination with page size controls  
✅ **Advanced Filtering** - Search, role, status, and department filters  
✅ **Row Selection** - Multi-row selection with select-all support  
✅ **Sticky Header** - Fixed header during scroll  
✅ **Virtualization** - Smooth scrolling for 10,000+ rows using React Virtual  
✅ **Responsive Design** - Mobile-friendly with ShadCN UI components  
✅ **Dark Mode Support** - Fully themed with Tailwind CSS

---

## Installation

The required packages are already installed:

```bash
npm install @tanstack/react-table @tanstack/react-virtual
```

---

## Component Architecture

### 1. **UsersTable Component**

`components/UsersTable.tsx`

Main table component with all features integrated.

**Props:**

```typescript
interface UsersTableProps {
  initialPageSize?: number; // Default: 50
  enableRowSelection?: boolean; // Default: true
  onRowSelectionChange?: (selectedRows: UserData[]) => void;
}
```

**Features:**

- Column definitions with custom cell rendering
- Server-side sorting (click column headers)
- Server-side pagination with controls
- Row virtualization for performance
- Loading states and empty states
- Styled badges for roles and statuses

### 2. **TableFilterControls Component**

`components/TableFilterControls.tsx`

Filter panel with search and dropdown controls.

**Features:**

- Search across all fields
- Role filter (admin, manager, viewer, user)
- Status filter (active, inactive, pending)
- Department filter (15 departments)
- Reset button to clear all filters

### 3. **Type Definitions**

`types/table.ts`

TypeScript interfaces for table state management.

---

## Usage Examples

### Basic Usage (Admin Dashboard)

```tsx
import { UsersTable } from "@/components/UsersTable";
import { UserData } from "@/types/api";

export default function AdminDashboard() {
  return (
    <UsersTable
      initialPageSize={50}
      enableRowSelection={true}
      onRowSelectionChange={(selectedRows: UserData[]) => {
        console.log("Selected users:", selectedRows);
      }}
    />
  );
}
```

### Read-Only Mode (Viewer Dashboard)

```tsx
<UsersTable initialPageSize={50} enableRowSelection={false} />
```

### Custom Page Size

```tsx
<UsersTable initialPageSize={100} enableRowSelection={true} />
```

---

## Column Configuration

The table includes the following columns:

| Column      | Sortable | Features                              |
| ----------- | -------- | ------------------------------------- |
| Select      | No       | Checkbox for row selection (optional) |
| ID          | No       | User identifier                       |
| Name        | Yes      | Click to sort alphabetically          |
| Email       | No       | User email address                    |
| Role        | Yes      | Color-coded badges                    |
| Department  | Yes      | Department name                       |
| Status      | Yes      | Color-coded status badges             |
| Join Date   | Yes      | Formatted date (MM/DD/YYYY)           |
| Last Active | No       | Date and time                         |

### Badge Colors

**Roles:**

- Admin: Red (`bg-red-100 text-red-800`)
- Manager: Blue (`bg-blue-100 text-blue-800`)
- Viewer: Green (`bg-green-100 text-green-800`)
- User: Gray (`bg-gray-100 text-gray-800`)

**Status:**

- Active: Green
- Inactive: Gray
- Pending: Yellow

---

## Virtualization

The table uses `@tanstack/react-virtual` for efficient rendering:

```typescript
const rowVirtualizer = useVirtualizer({
  count: rows.length,
  getScrollElement: () => tableContainerRef.current,
  estimateSize: () => 50, // Row height in pixels
  overscan: 10, // Render 10 extra rows above/below viewport
});
```

**Performance:**

- Only renders visible rows + overscan
- Smooth scrolling with 10,000+ rows
- Fixed height container (600px)
- Dynamic positioning with transforms

---

## Server-side Operations

All data operations are performed on the server:

### Sorting

```typescript
const params = new URLSearchParams({
  sortBy: "name",
  sortOrder: "asc", // or 'desc'
});
```

### Filtering

```typescript
const params = new URLSearchParams({
  search: "john",
  role: "admin",
  status: "active",
  department: "Engineering",
});
```

### Pagination

```typescript
const params = new URLSearchParams({
  page: "1",
  pageSize: "50",
});
```

---

## State Management

The component manages the following state:

```typescript
const [data, setData] = useState<UserData[]>([]);
const [loading, setLoading] = useState(false);
const [sorting, setSorting] = useState<SortingState>([]);
const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
const [filters, setFilters] = useState<TableFilters>({
  search: "",
  role: "",
  status: "",
  department: "",
});
const [pagination, setPagination] = useState<TablePagination>({
  pageIndex: 0,
  pageSize: initialPageSize,
});
```

**Auto-fetch on change:**

```typescript
useEffect(() => {
  fetchData();
}, [pagination.pageIndex, pagination.pageSize, sorting, filters]);
```

---

## Pagination Controls

The table footer includes comprehensive pagination:

- **First Page** button (⏮)
- **Previous Page** button (◀)
- **Page indicator** (Page X of Y)
- **Next Page** button (▶)
- **Last Page** button (⏭)
- **Page size selector** (10, 20, 50, 100 rows)
- **Results counter** (Showing X to Y of Z results)

---

## Customization

### Changing Row Height

Edit the `estimateSize` in the virtualizer:

```typescript
const rowVirtualizer = useVirtualizer({
  estimateSize: () => 60, // Increase from 50 to 60px
});
```

### Changing Table Height

Edit the container style:

```typescript
<div
  ref={tableContainerRef}
  className="overflow-auto"
  style={{ height: '800px' }}  // Change from 600px
>
```

### Adding New Columns

Add to the `columns` array:

```typescript
{
  accessorKey: 'phone',
  header: 'Phone',
  cell: ({ getValue }) => getValue() as string,
  size: 150,
}
```

### Custom Cell Rendering

```typescript
{
  accessorKey: 'salary',
  header: 'Salary',
  cell: ({ getValue }) => {
    const value = getValue() as number;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  },
}
```

---

## Performance Optimization

### 1. **Virtualization**

Only renders visible rows (~20) instead of all 10,000 rows.

### 2. **Server-side Pagination**

Fetches only one page of data at a time (default 50 rows).

### 3. **Memoization**

Column definitions are memoized with `useMemo`.

### 4. **Debouncing** (Future Enhancement)

Consider adding debounced search:

```typescript
const debouncedSearch = useMemo(
  () =>
    debounce((value: string) => {
      setFilters({ ...filters, search: value });
    }, 300),
  [filters]
);
```

---

## Integration Points

### Admin Dashboard

`app/dashboard/admin/page.tsx`

- Full access with row selection
- Can manage selected users
- All filtering and sorting enabled

### Manager Dashboard

`app/dashboard/manager/page.tsx`

- Full access with row selection
- Team management features
- All filtering and sorting enabled

### Viewer Dashboard

`app/dashboard/viewer/page.tsx`

- Read-only access (no row selection)
- Browse and filter users
- All sorting and filtering enabled

---

## API Integration

The table connects to `/api/users` endpoint:

**Request:**

```
GET /api/users?page=1&pageSize=50&search=john&role=admin&sortBy=name&sortOrder=asc
```

**Response:**

```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "pageSize": 50,
    "total": 10000,
    "totalPages": 200
  }
}
```

See `API_DOCUMENTATION.md` for complete API details.

---

## Keyboard Accessibility

- **Tab** - Navigate between controls
- **Enter/Space** - Toggle checkboxes
- **Arrow keys** - Scroll through data (when focused)

---

## Future Enhancements

- [ ] Column resizing
- [ ] Column reordering (drag & drop)
- [ ] Export to CSV/Excel
- [ ] Advanced filters (date range picker)
- [ ] Bulk actions (delete, update selected)
- [ ] Column visibility toggle
- [ ] Saved filter presets
- [ ] Real-time updates (WebSocket)

---

## Troubleshooting

### Table not loading data

Check network tab for API response:

```typescript
console.log("API Response:", result);
```

### Virtualization not smooth

Increase overscan:

```typescript
overscan: 20,  // Default: 10
```

### Sorting not working

Verify `manualSorting: true` is set:

```typescript
const table = useReactTable({
  manualSorting: true,
  // ...
});
```

---

## Dependencies

```json
{
  "@tanstack/react-table": "^8.x",
  "@tanstack/react-virtual": "^3.x",
  "lucide-react": "^0.x",
  "react": "^19.x"
}
```

---

## References

- [TanStack Table Docs](https://tanstack.com/table/latest)
- [TanStack Virtual Docs](https://tanstack.com/virtual/latest)
- [ShadCN UI](https://ui.shadcn.com/)
