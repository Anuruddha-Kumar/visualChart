import { useState, useEffect } from 'react';
import type { FilterState } from '../types';

const defaultFilters: FilterState = {
  searchQuery: '',
  statusFilter: 'all',
  selectedChain: 'all'
};

export function useFilterPersistance() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  // Load filters from localStorage on mount
  useEffect(() => {
    const savedFilters = localStorage.getItem('crypto-dashboard-filters');
    if (savedFilters) {
      try {
        const parsed = JSON.parse(savedFilters);
        setFilters({ ...defaultFilters, ...parsed });
      } catch (error) {
        console.warn('Failed to parse saved filters:', error);
        localStorage.removeItem('crypto-dashboard-filters');
      }
    }
  }, []);

  // Save filters to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('crypto-dashboard-filters', JSON.stringify(filters));
  }, [filters]);

  const updateFilters = (newFilters: Partial<FilterState>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  return {
    filters,
    updateFilters
  };
}