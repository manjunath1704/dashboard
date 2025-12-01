import type { FilterParams, SortParams, PaginationParams, PaginatedResponse } from '@/types';

/**
 * Filter array based on filter parameters
 */
export function applyFilters<T extends Record<string, any>>(
  data: T[],
  filters: FilterParams
): T[] {
  let filtered = [...data];

  // Search filter (searches across multiple fields)
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter((item) => {
      return Object.values(item).some((value) =>
        String(value).toLowerCase().includes(searchLower)
      );
    });
  }

  // Role filter
  if (filters.role) {
    filtered = filtered.filter((item) => item.role === filters.role);
  }

  // Status filter
  if (filters.status) {
    filtered = filtered.filter((item) => item.status === filters.status);
  }

  // Department filter
  if (filters.department) {
    filtered = filtered.filter((item) => item.department === filters.department);
  }

  // Date range filters
  if (filters.dateFrom) {
    const fromDate = new Date(filters.dateFrom);
    filtered = filtered.filter((item) => {
      const itemDate = new Date(item.joinDate || item.createdAt);
      return itemDate >= fromDate;
    });
  }

  if (filters.dateTo) {
    const toDate = new Date(filters.dateTo);
    filtered = filtered.filter((item) => {
      const itemDate = new Date(item.joinDate || item.createdAt);
      return itemDate <= toDate;
    });
  }

  return filtered;
}

/**
 * Sort array based on sort parameters
 */
export function applySort<T extends Record<string, any>>(
  data: T[],
  sort: SortParams
): T[] {
  if (!sort.sortBy) return data;

  const sorted = [...data];
  const order = sort.sortOrder === 'desc' ? -1 : 1;

  sorted.sort((a, b) => {
    const aValue = a[sort.sortBy!];
    const bValue = b[sort.sortBy!];

    // Handle null/undefined
    if (aValue == null && bValue == null) return 0;
    if (aValue == null) return 1;
    if (bValue == null) return -1;

    // Handle dates
    if (sort.sortBy?.includes('Date') || sort.sortBy?.includes('Active')) {
      return (new Date(aValue).getTime() - new Date(bValue).getTime()) * order;
    }

    // Handle numbers
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return (aValue - bValue) * order;
    }

    // Handle strings
    return String(aValue).localeCompare(String(bValue)) * order;
  });

  return sorted;
}

/**
 * Apply pagination to array
 */
export function applyPagination<T>(
  data: T[],
  pagination: PaginationParams
): { data: T[]; total: number } {
  const page = Math.max(1, pagination.page || 1);
  const pageSize = Math.min(100, Math.max(1, pagination.pageSize || pagination.limit || 10));
  
  const offset = pagination.offset !== undefined 
    ? pagination.offset 
    : (page - 1) * pageSize;

  const paginatedData = data.slice(offset, offset + pageSize);

  return {
    data: paginatedData,
    total: data.length,
  };
}

/**
 * Create paginated response
 */
export function createPaginatedResponse<T>(
  data: T[],
  total: number,
  page: number,
  pageSize: number
): PaginatedResponse<T> {
  return {
    data,
    pagination: {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
    },
  };
}

/**
 * Parse query parameters from URL search params
 */
export function parseQueryParams(searchParams: URLSearchParams): {
  filters: FilterParams;
  sort: SortParams;
  pagination: PaginationParams;
} {
  return {
    filters: {
      search: searchParams.get('search') || undefined,
      role: searchParams.get('role') || undefined,
      status: searchParams.get('status') || undefined,
      department: searchParams.get('department') || undefined,
      dateFrom: searchParams.get('dateFrom') || undefined,
      dateTo: searchParams.get('dateTo') || undefined,
    },
    sort: {
      sortBy: searchParams.get('sortBy') || undefined,
      sortOrder: (searchParams.get('sortOrder') as 'asc' | 'desc') || 'asc',
    },
    pagination: {
      page: parseInt(searchParams.get('page') || '1'),
      pageSize: parseInt(searchParams.get('pageSize') || '10'),
      limit: parseInt(searchParams.get('limit') || '10'),
      offset: searchParams.get('offset') 
        ? parseInt(searchParams.get('offset')!) 
        : undefined,
    },
  };
}
