"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  RowSelectionState,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { UserData, PaginatedResponse } from "@/types/api";
import { TableFilters, TablePagination, UsersTableProps } from "@/types/table";
import { TableFilterControls } from "./TableFilterControls";
import { ShimmerTable } from "./ShimmerLoading";
import { Button } from "./ui/button";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

export function UsersTable({
  initialPageSize = 50,
  enableRowSelection = true,
  onRowSelectionChange,
}: UsersTableProps) {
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
  const [totalPages, setTotalPages] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);

  const tableContainerRef = useRef<HTMLDivElement>(null);

  // Column definitions
  const columns = useMemo<ColumnDef<UserData>[]>(
    () => [
      // Selection column
      ...(enableRowSelection
        ? [
            {
              id: "select",
              header: ({ table }) => {
                const checkbox = table.getIsAllRowsSelected()
                  ? true
                  : table.getIsSomeRowsSelected()
                  ? "indeterminate"
                  : false;
                return (
                  <input
                    type="checkbox"
                    checked={checkbox === true}
                    ref={(el) => {
                      if (el) el.indeterminate = checkbox === "indeterminate";
                    }}
                    onChange={table.getToggleAllRowsSelectedHandler()}
                    className="cursor-pointer"
                  />
                );
              },
              cell: ({ row }) => (
                <input
                  type="checkbox"
                  checked={row.getIsSelected()}
                  disabled={!row.getCanSelect()}
                  onChange={row.getToggleSelectedHandler()}
                  className="cursor-pointer"
                />
              ),
              size: 50,
            } as ColumnDef<UserData>,
          ]
        : []),
      {
        accessorKey: "id",
        header: "ID",
        size: 100,
      },
      {
        accessorKey: "name",
        header: ({ column }) => {
          return (
            <button
              className="flex items-center gap-2 hover:text-primary"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              Name
              {column.getIsSorted() === "asc" ? (
                <ArrowUp className="h-4 w-4" />
              ) : column.getIsSorted() === "desc" ? (
                <ArrowDown className="h-4 w-4" />
              ) : (
                <ArrowUpDown className="h-4 w-4" />
              )}
            </button>
          );
        },
        size: 200,
      },
      {
        accessorKey: "email",
        header: "Email",
        size: 250,
      },
      {
        accessorKey: "role",
        header: ({ column }) => {
          return (
            <button
              className="flex items-center gap-2 hover:text-primary"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              Role
              {column.getIsSorted() === "asc" ? (
                <ArrowUp className="h-4 w-4" />
              ) : column.getIsSorted() === "desc" ? (
                <ArrowDown className="h-4 w-4" />
              ) : (
                <ArrowUpDown className="h-4 w-4" />
              )}
            </button>
          );
        },
        cell: ({ getValue }) => {
          const role = getValue() as string;
          const colors = {
            admin: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
            manager:
              "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
            viewer:
              "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
            user: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
          };
          return (
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                colors[role as keyof typeof colors] || colors.user
              }`}
            >
              {role}
            </span>
          );
        },
        size: 120,
      },
      {
        accessorKey: "department",
        header: ({ column }) => {
          return (
            <button
              className="flex items-center gap-2 hover:text-primary"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              Department
              {column.getIsSorted() === "asc" ? (
                <ArrowUp className="h-4 w-4" />
              ) : column.getIsSorted() === "desc" ? (
                <ArrowDown className="h-4 w-4" />
              ) : (
                <ArrowUpDown className="h-4 w-4" />
              )}
            </button>
          );
        },
        size: 180,
      },
      {
        accessorKey: "status",
        header: ({ column }) => {
          return (
            <button
              className="flex items-center gap-2 hover:text-primary"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              Status
              {column.getIsSorted() === "asc" ? (
                <ArrowUp className="h-4 w-4" />
              ) : column.getIsSorted() === "desc" ? (
                <ArrowDown className="h-4 w-4" />
              ) : (
                <ArrowUpDown className="h-4 w-4" />
              )}
            </button>
          );
        },
        cell: ({ getValue }) => {
          const status = getValue() as string;
          const colors = {
            active:
              "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
            inactive:
              "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
            pending:
              "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
          };
          return (
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                colors[status as keyof typeof colors]
              }`}
            >
              {status}
            </span>
          );
        },
        size: 120,
      },
      {
        accessorKey: "joinDate",
        header: ({ column }) => {
          return (
            <button
              className="flex items-center gap-2 hover:text-primary"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              Join Date
              {column.getIsSorted() === "asc" ? (
                <ArrowUp className="h-4 w-4" />
              ) : column.getIsSorted() === "desc" ? (
                <ArrowDown className="h-4 w-4" />
              ) : (
                <ArrowUpDown className="h-4 w-4" />
              )}
            </button>
          );
        },
        cell: ({ getValue }) => {
          const date = new Date(getValue() as string);
          return date.toLocaleDateString();
        },
        size: 150,
      },
      {
        accessorKey: "lastActive",
        header: "Last Active",
        cell: ({ getValue }) => {
          const date = new Date(getValue() as string);
          return date.toLocaleString();
        },
        size: 180,
      },
    ],
    [enableRowSelection]
  );

  // Fetch data from API
  const fetchData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(pagination.pageIndex + 1),
        pageSize: String(pagination.pageSize),
        ...(filters.search && { search: filters.search }),
        ...(filters.role && { role: filters.role }),
        ...(filters.status && { status: filters.status }),
        ...(filters.department && { department: filters.department }),
        ...(sorting.length > 0 && {
          sortBy: sorting[0].id,
          sortOrder: sorting[0].desc ? "desc" : "asc",
        }),
      });

      const response = await fetch(`/api/users?${params}`);
      const result: PaginatedResponse<UserData> = await response.json();

      setData(result.data);
      setTotalPages(result.pagination.totalPages);
      setTotalRecords(result.pagination.total);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch data when dependencies change
  useEffect(() => {
    fetchData();
  }, [pagination.pageIndex, pagination.pageSize, sorting, filters]);

  // Initialize table
  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      rowSelection,
      pagination,
    },
    enableRowSelection: enableRowSelection,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    manualPagination: true,
    manualSorting: true,
    pageCount: totalPages,
  });

  // Virtualization
  const { rows } = table.getRowModel();
  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => tableContainerRef.current,
    estimateSize: () => 50,
    overscan: 10,
  });

  // Handle row selection change
  useEffect(() => {
    if (onRowSelectionChange) {
      const selectedRows = table
        .getSelectedRowModel()
        .rows.map((row) => row.original);
      onRowSelectionChange(selectedRows);
    }
  }, [rowSelection, onRowSelectionChange, table]);

  // Reset filters
  const handleResetFilters = () => {
    setFilters({
      search: "",
      role: "",
      status: "",
      department: "",
    });
    setPagination({ ...pagination, pageIndex: 0 });
  };

  return (
    <div className="space-y-4">
      {/* Filter Controls */}
      <TableFilterControls
        filters={filters}
        onFilterChange={(newFilters) => {
          setFilters(newFilters);
          setPagination({ ...pagination, pageIndex: 0 });
        }}
        onReset={handleResetFilters}
      />

      {/* Selection Info */}
      {enableRowSelection && Object.keys(rowSelection).length > 0 && (
        <div className="flex items-center gap-2 p-3 bg-primary/10 rounded-lg">
          <span className="text-sm font-medium">
            {Object.keys(rowSelection).length} row(s) selected
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setRowSelection({})}
          >
            Clear Selection
          </Button>
        </div>
      )}

      {/* Table Container with Virtualization */}
      <div className="border rounded-lg overflow-hidden">
        <div
          ref={tableContainerRef}
          className="overflow-auto"
          style={{ height: "600px" }}
        >
          <table className="w-full">
            {/* Sticky Header */}
            <thead className="bg-muted sticky top-0 z-10">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      style={{ width: header.getSize() }}
                      className="px-4 py-3 text-left text-sm font-medium border-b"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>

            {/* Virtualized Body */}
            <tbody
              style={{
                position: "relative",
                height: `${rowVirtualizer.getTotalSize()}px`,
              }}
            >
              {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                const row = rows[virtualRow.index];
                return (
                  <tr
                    key={row.id}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: `${virtualRow.size}px`,
                      transform: `translateY(${virtualRow.start}px)`,
                      display: "flex",
                    }}
                    className="border-b hover:bg-muted/50"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        style={{ width: cell.column.getSize() }}
                        className="px-4 py-3 text-sm flex items-center"
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Loading State */}
          {loading && (
            <div className="p-4">
              <ShimmerTable />
            </div>
          )}

          {/* Empty State */}
          {!loading && data.length === 0 && (
            <div className="flex items-center justify-center py-8 text-muted-foreground">
              No users found
            </div>
          )}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-2">
        <div className="text-sm text-muted-foreground">
          Showing {pagination.pageIndex * pagination.pageSize + 1} to{" "}
          {Math.min(
            (pagination.pageIndex + 1) * pagination.pageSize,
            totalRecords
          )}{" "}
          of {totalRecords} results
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronsLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <span className="text-sm">
            Page {pagination.pageIndex + 1} of {totalPages}
          </span>

          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.setPageIndex(totalPages - 1)}
            disabled={!table.getCanNextPage()}
          >
            <ChevronsRight className="h-4 w-4" />
          </Button>

          <select
            value={pagination.pageSize}
            onChange={(e) => {
              table.setPageSize(Number(e.target.value));
            }}
            className="ml-2 h-8 w-20 rounded-md border border-input bg-background px-2 text-sm"
          >
            {[10, 20, 50, 100].map((pageSize) => (
              <option key={pageSize} value={pageSize}>
                {pageSize} rows
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
