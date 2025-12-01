import { UserData } from './api';

export interface TableFilters {
  search: string;
  role: string;
  status: string;
  department: string;
}

export interface TableSorting {
  id: string;
  desc: boolean;
}

export interface TablePagination {
  pageIndex: number;
  pageSize: number;
}

export interface TableState {
  filters: TableFilters;
  sorting: TableSorting[];
  pagination: TablePagination;
  rowSelection: Record<string, boolean>;
}

export interface UsersTableProps {
  initialPageSize?: number;
  enableRowSelection?: boolean;
  onRowSelectionChange?: (selectedRows: UserData[]) => void;
}
