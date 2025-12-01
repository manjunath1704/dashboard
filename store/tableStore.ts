'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface PaginationState {
  pageIndex: number;
  pageSize: number;
}

export interface SortingState {
  id: string;
  desc: boolean;
}

export interface RowSelectionState {
  [key: string]: boolean;
}

interface TableState {
  // Pagination
  pagination: PaginationState;
  setPagination: (pagination: PaginationState) => void;
  setPageIndex: (pageIndex: number) => void;
  setPageSize: (pageSize: number) => void;
  resetPagination: () => void;

  // Sorting
  sorting: SortingState[];
  setSorting: (sorting: SortingState[]) => void;
  addSort: (columnId: string, desc: boolean) => void;
  removeSort: (columnId: string) => void;
  resetSorting: () => void;

  // Row Selection
  rowSelection: RowSelectionState;
  setRowSelection: (selection: RowSelectionState) => void;
  toggleRowSelection: (rowId: string) => void;
  toggleAllRowsSelection: (rowIds: string[]) => void;
  clearRowSelection: () => void;
  getSelectedRowCount: () => number;

  // Column Visibility
  columnVisibility: Record<string, boolean>;
  setColumnVisibility: (visibility: Record<string, boolean>) => void;
  toggleColumnVisibility: (columnId: string) => void;

  // Global Reset
  resetTableState: () => void;
}

const defaultPagination: PaginationState = {
  pageIndex: 0,
  pageSize: 50,
};

export const useTableStore = create<TableState>()(
  persist(
    (set, get) => ({
      // Pagination
      pagination: defaultPagination,

      setPagination: (pagination) => set({ pagination }),

      setPageIndex: (pageIndex) =>
        set((state) => ({
          pagination: { ...state.pagination, pageIndex },
        })),

      setPageSize: (pageSize) =>
        set((state) => ({
          pagination: { ...state.pagination, pageSize, pageIndex: 0 },
        })),

      resetPagination: () => set({ pagination: defaultPagination }),

      // Sorting
      sorting: [],

      setSorting: (sorting) => set({ sorting }),

      addSort: (columnId, desc) =>
        set((state) => {
          const existingIndex = state.sorting.findIndex((s) => s.id === columnId);
          if (existingIndex >= 0) {
            const newSorting = [...state.sorting];
            newSorting[existingIndex] = { id: columnId, desc };
            return { sorting: newSorting };
          }
          return { sorting: [...state.sorting, { id: columnId, desc }] };
        }),

      removeSort: (columnId) =>
        set((state) => ({
          sorting: state.sorting.filter((s) => s.id !== columnId),
        })),

      resetSorting: () => set({ sorting: [] }),

      // Row Selection
      rowSelection: {},

      setRowSelection: (selection) => set({ rowSelection: selection }),

      toggleRowSelection: (rowId) =>
        set((state) => {
          const newSelection = { ...state.rowSelection };
          if (newSelection[rowId]) {
            delete newSelection[rowId];
          } else {
            newSelection[rowId] = true;
          }
          return { rowSelection: newSelection };
        }),

      toggleAllRowsSelection: (rowIds) =>
        set((state) => {
          const allSelected = rowIds.every((id) => state.rowSelection[id]);
          if (allSelected) {
            return { rowSelection: {} };
          } else {
            const newSelection: RowSelectionState = {};
            rowIds.forEach((id) => {
              newSelection[id] = true;
            });
            return { rowSelection: newSelection };
          }
        }),

      clearRowSelection: () => set({ rowSelection: {} }),

      getSelectedRowCount: () => Object.keys(get().rowSelection).length,

      // Column Visibility
      columnVisibility: {},

      setColumnVisibility: (visibility) => set({ columnVisibility: visibility }),

      toggleColumnVisibility: (columnId) =>
        set((state) => ({
          columnVisibility: {
            ...state.columnVisibility,
            [columnId]: !state.columnVisibility[columnId],
          },
        })),

      // Global Reset
      resetTableState: () =>
        set({
          pagination: defaultPagination,
          sorting: [],
          rowSelection: {},
          columnVisibility: {},
        }),
    }),
    {
      name: 'table-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        pagination: state.pagination,
        sorting: state.sorting,
        columnVisibility: state.columnVisibility,
        // Don't persist row selection
      }),
    }
  )
);
