import { useState, useEffect } from 'react';
import PortfolioChart from '../../Charts/PortfolioChart';
import CryptoTable from '../Table/CryptoTable';
import DashboardFilters from '../Filters/DashboardFilters';
import { useFilterPersistance } from '../../hooks/useFilterPersistance';
import { mockCryptoData } from '../../data/mockData';
import type { CryptoAsset, FilterState } from '../../types';

export default function Dashboard() {
  const { filters, updateFilters } = useFilterPersistance();
  const [filteredData, setFilteredData] = useState<CryptoAsset[]>([]);

  useEffect(() => {
    let data = [...mockCryptoData];
    
    // Apply search filter
    if (filters.searchQuery) {
      data = data.filter(asset => 
        asset.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        asset.symbol.toLowerCase().includes(filters.searchQuery.toLowerCase())
      );
    }
    
    // Apply status filter
    if (filters.statusFilter !== 'all') {
      data = data.filter(asset => asset.status === filters.statusFilter);
    }
    
    // Apply chain filter from donut chart
    if (filters.selectedChain && filters.selectedChain !== 'all') {
      data = data.filter(asset => asset.chain === filters.selectedChain);
    }

    setFilteredData(data);
  }, [filters]);

  const handleChartClick = (chain: string) => {
    updateFilters({
      selectedChain: filters.selectedChain === chain ? 'all' : chain
    });
  };

  const handleSearchChange = (query: string) => {
    updateFilters({ searchQuery: query });
  };

  const handleStatusFilter = (status: string) => {
    updateFilters({ statusFilter: status });
  };

  const clearFilters = () => {
    updateFilters({
      searchQuery: '',
      statusFilter: 'all',
      selectedChain: 'all'
    });
  };

  const activeFiltersCount = [
    filters.searchQuery,
    filters.statusFilter !== 'all',
    filters.selectedChain !== 'all'
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Crypto Portfolio Tracker
          </h1>
          <p className="text-gray-600">
            Track your cryptocurrency investments across multiple chains
          </p>
        </div>

        {/* Filters Section */}
        <DashboardFilters
          searchQuery={filters.searchQuery}
          statusFilter={filters.statusFilter}
          selectedChain={filters.selectedChain}
          onSearchChange={handleSearchChange}
          onStatusFilter={handleStatusFilter}
          onClearFilters={clearFilters}
          activeFiltersCount={activeFiltersCount}
        />

        {/* Charts & Table Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Chart Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Portfolio Allocation
              </h2>
              <PortfolioChart
                data={filteredData}
                onSegmentClick={handleChartClick}
                selectedChain={filters.selectedChain}
              />
            </div>
          </div>

          {/* Table Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">
                  Assets ({filteredData.length})
                </h2>
                <div className="text-sm text-gray-500">
                  {activeFiltersCount > 0 && (
                    <span>{activeFiltersCount} active filter(s)</span>
                  )}
                </div>
              </div>
              <CryptoTable data={filteredData} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}