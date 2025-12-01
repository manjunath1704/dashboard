# API Documentation

## Overview

The dashboard API provides endpoints for user management and real-time metrics. All endpoints support JSON responses and implement server-side filtering, sorting, and pagination.

## Base URL

```
http://localhost:3000/api
```

## Authentication

All API endpoints (except auth endpoints) require authentication via JWT token stored in HTTP-only cookies.

---

## Endpoints

### Users API

#### Get All Users

```
GET /api/users
```

Returns a paginated list of users with support for filtering, sorting, and pagination.

**Query Parameters:**

| Parameter    | Type   | Default | Description                         |
| ------------ | ------ | ------- | ----------------------------------- |
| `page`       | number | 1       | Page number                         |
| `pageSize`   | number | 10      | Items per page (max 100)            |
| `limit`      | number | 10      | Alias for pageSize                  |
| `offset`     | number | -       | Manual offset (alternative to page) |
| `sortBy`     | string | -       | Field to sort by                    |
| `sortOrder`  | string | 'asc'   | Sort order: 'asc' or 'desc'         |
| `search`     | string | -       | Search across all fields            |
| `role`       | string | -       | Filter by role                      |
| `status`     | string | -       | Filter by status                    |
| `department` | string | -       | Filter by department                |
| `dateFrom`   | string | -       | Filter by join date (ISO 8601)      |
| `dateTo`     | string | -       | Filter by join date (ISO 8601)      |

**Example Requests:**

```bash
# Get first page with 20 users
GET /api/users?page=1&pageSize=20

# Search for users
GET /api/users?search=john

# Filter by role and status
GET /api/users?role=admin&status=active

# Sort by join date (newest first)
GET /api/users?sortBy=joinDate&sortOrder=desc

# Complex query
GET /api/users?page=2&pageSize=50&role=manager&department=Engineering&sortBy=name&sortOrder=asc
```

**Response:**

```json
{
  "data": [
    {
      "id": "user-1",
      "name": "John Doe",
      "email": "john.doe@company.com",
      "role": "admin",
      "department": "Engineering",
      "status": "active",
      "joinDate": "2023-01-15T00:00:00.000Z",
      "lastActive": "2024-11-24T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 10,
    "total": 10000,
    "totalPages": 1000
  }
}
```

#### Get User by ID

```
GET /api/users/[id]
```

Returns a single user by ID.

**Example:**

```bash
GET /api/users/user-1
```

**Response:**

```json
{
  "id": "user-1",
  "name": "John Doe",
  "email": "john.doe@company.com",
  "role": "admin",
  "department": "Engineering",
  "status": "active",
  "joinDate": "2023-01-15T00:00:00.000Z",
  "lastActive": "2024-11-24T10:30:00.000Z"
}
```

#### Get User Statistics

```
GET /api/users/stats
```

Returns aggregated statistics grouped by a specified field.

**Query Parameters:**

| Parameter | Type   | Default      | Description                                  |
| --------- | ------ | ------------ | -------------------------------------------- |
| `groupBy` | string | 'department' | Field to group by (role, status, department) |

**Example:**

```bash
GET /api/users/stats?groupBy=department
```

**Response:**

```json
{
  "groupBy": "department",
  "total": 10000,
  "stats": [
    {
      "label": "Engineering",
      "count": 2150,
      "percentage": "21.50"
    },
    {
      "label": "Sales",
      "count": 1850,
      "percentage": "18.50"
    }
  ]
}
```

---

### Metrics API

#### Get Current Metrics

```
GET /api/metrics
```

Returns real-time system and user metrics.

**Query Parameters:**

| Parameter | Type    | Default | Description                 |
| --------- | ------- | ------- | --------------------------- |
| `history` | boolean | false   | Include historical data     |
| `hours`   | number  | 24      | Hours of history to include |

**Example:**

```bash
# Get current metrics
GET /api/metrics

# Get metrics with 48 hours of history
GET /api/metrics?history=true&hours=48
```

**Response:**

```json
{
  "totalUsers": 10000,
  "activeUsers": 7500,
  "newUsersToday": 45,
  "newUsersWeek": 320,
  "totalRevenue": 275000,
  "activeProjects": 42,
  "completedTasks": 950,
  "pendingTasks": 125,
  "systemHealth": "good",
  "cpuUsage": 35,
  "memoryUsage": 68,
  "storageUsage": 52,
  "timestamp": "2024-11-24T12:00:00.000Z",
  "history": [
    {
      "timestamp": "2024-11-23T12:00:00.000Z",
      "activeUsers": 450,
      "requests": 12500,
      "responseTime": 85
    }
  ]
}
```

---

## Data Models

### User

```typescript
{
  id: string;
  name: string;
  email: string;
  role: "admin" | "manager" | "viewer" | "user";
  department: string;
  status: "active" | "inactive" | "pending";
  joinDate: string; // ISO 8601
  lastActive: string; // ISO 8601
}
```

### Metrics

```typescript
{
  totalUsers: number;
  activeUsers: number;
  newUsersToday: number;
  newUsersWeek: number;
  totalRevenue: number;
  activeProjects: number;
  completedTasks: number;
  pendingTasks: number;
  systemHealth: "good" | "warning" | "critical";
  cpuUsage: number;
  memoryUsage: number;
  storageUsage: number;
  timestamp: string;
}
```

---

## Performance

- **Dataset Size**: 10,000+ users
- **Response Time**: < 100ms for paginated queries
- **Server-side Processing**: All filtering, sorting, and pagination
- **Caching**: User dataset cached in memory after first generation

---

## Error Responses

All endpoints return standard error responses:

```json
{
  "error": "Error message description"
}
```

**HTTP Status Codes:**

- `200` - Success
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

---

## Rate Limiting

Currently no rate limiting is implemented. In production, consider adding rate limiting middleware.

---

## Examples

### Fetch Active Admin Users

```bash
curl "http://localhost:3000/api/users?role=admin&status=active&pageSize=50"
```

### Search and Sort

```bash
curl "http://localhost:3000/api/users?search=engineering&sortBy=joinDate&sortOrder=desc"
```

### Get Realtime Metrics

```bash
curl "http://localhost:3000/api/metrics?history=true&hours=12"
```
