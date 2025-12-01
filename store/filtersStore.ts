'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface TableFilters {
  search: string;
  role: string;
  status: string;
  department: string;
}

interface FiltersState {
  filters: TableFilters;
  setFilters: (filters: Partial<TableFilters>) => void;
  setFilter: (key: keyof TableFilters, value: string) => void;
  resetFilters: () => void;
  hasActiveFilters: () => boolean;
}

const defaultFilters: TableFilters = {
  search: '',
  role: '',
  status: '',
  department: '',
};

export const useFiltersStore = create<FiltersState>()(
  persist(
    (set, get) => ({
      filters: defaultFilters,

      setFilters: (newFilters) =>
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
        })),

      setFilter: (key, value) =>
        set((state) => ({
          filters: { ...state.filters, [key]: value },
        })),

      resetFilters: () => set({ filters: defaultFilters }),

      hasActiveFilters: () => {
        const { filters } = get();
        return Object.values(filters).some((value) => value !== '');
      },
    }),
    {
      name: 'filters-storage',
      storage: createJSONStorage(() => sessionStorage), // Use sessionStorage for filters
      partialize: (state) => ({ filters: state.filters }),
    }
  )
);
