// API Query Parameters Types
export interface PaginationParams {
  page?: number;
  pageSize?: number;
  limit?: number;
  offset?: number;
}

export interface SortParams {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface FilterParams {
  search?: string;
  role?: string;
  status?: string;
  department?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface QueryParams extends PaginationParams, SortParams, FilterParams {}

// API Response Types
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

// User Types
export interface UserData {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'viewer' | 'user';
  department: string;
  status: 'active' | 'inactive' | 'pending';
  joinDate: string;
  lastActive: string;
  avatar?: string;
}

// Metrics Types
export interface Metrics {
  totalUsers: number;
  activeUsers: number;
  newUsersToday: number;
  newUsersWeek: number;
  totalRevenue: number;
  activeProjects: number;
  completedTasks: number;
  pendingTasks: number;
  systemHealth: 'good' | 'warning' | 'critical';
  cpuUsage: number;
  memoryUsage: number;
  storageUsage: number;
  timestamp: string;
}

export interface MetricsHistory {
  timestamp: string;
  activeUsers: number;
  requests: number;
  responseTime: number;
}
