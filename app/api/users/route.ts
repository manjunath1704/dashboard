import { NextRequest, NextResponse } from 'next/server';
import { getUsersDatabase } from '@/lib/mockDb';
import {
  parseQueryParams,
  applyFilters,
  applySort,
  applyPagination,
  createPaginatedResponse,
} from '@/utils/queryUtils';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    // Parse query parameters
    const { filters, sort, pagination } = parseQueryParams(searchParams);

    // Get all users from mock database
    let users = getUsersDatabase();

    // Apply filters
    users = applyFilters(users, filters);

    // Apply sorting
    users = applySort(users, sort);

    // Get total before pagination
    const total = users.length;

    // Apply pagination
    const { data: paginatedUsers } = applyPagination(users, pagination);

    // Create paginated response
    const response = createPaginatedResponse(
      paginatedUsers,
      total,
      pagination.page || 1,
      pagination.pageSize || pagination.limit || 10
    );

    return NextResponse.json(response);
  } catch (error) {
    console.error('Users API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}

// GET single user by ID
export async function getById(id: string) {
  try {
    const users = getUsersDatabase();
    const user = users.find((u) => u.id === id);

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error('User fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch user' },
      { status: 500 }
    );
  }
}
