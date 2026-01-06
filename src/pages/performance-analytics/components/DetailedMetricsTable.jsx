import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const DetailedMetricsTable = ({ trades, onFilterChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [filterStrategy, setFilterStrategy] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const strategies = ['all', ...new Set(trades.map(t => t.strategy))];

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev?.key === key && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const filteredTrades = trades?.filter(trade => {
      const matchesSearch = trade?.pair?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                          trade?.strategy?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      const matchesStrategy = filterStrategy === 'all' || trade?.strategy === filterStrategy;
      return matchesSearch && matchesStrategy;
    })?.sort((a, b) => {
      const aValue = a?.[sortConfig?.key];
      const bValue = b?.[sortConfig?.key];
      const direction = sortConfig?.direction === 'asc' ? 1 : -1;
      
      if (typeof aValue === 'string') {
        return aValue?.localeCompare(bValue) * direction;
      }
      return (aValue - bValue) * direction;
    });

  const totalPages = Math.ceil(filteredTrades?.length / itemsPerPage);
  const paginatedTrades = filteredTrades?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getSortIcon = (key) => {
    if (sortConfig?.key !== key) return 'ChevronsUpDown';
    return sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
            Trade-by-Trade Analysis
          </h2>
          <p className="text-sm text-muted-foreground mt-1 caption">
            Detailed breakdown of all executed trades
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 sm:flex-initial">
            <Icon
              name="Search"
              size={18}
              color="var(--color-muted-foreground)"
              className="absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              type="text"
              placeholder="Search trades..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-full sm:w-64 h-10 pl-10 pr-4 bg-input border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background transition-smooth"
            />
          </div>

          <select
            value={filterStrategy}
            onChange={(e) => setFilterStrategy(e?.target?.value)}
            className="h-10 px-4 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background transition-smooth"
          >
            {strategies?.map(strategy => (
              <option key={strategy} value={strategy}>
                {strategy === 'all' ? 'All Strategies' : strategy}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="overflow-x-auto scrollbar-custom">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('date')}
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
                >
                  Date
                  <Icon name={getSortIcon('date')} size={16} color="currentColor" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('pair')}
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
                >
                  Pair
                  <Icon name={getSortIcon('pair')} size={16} color="currentColor" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('strategy')}
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
                >
                  Strategy
                  <Icon name={getSortIcon('strategy')} size={16} color="currentColor" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('type')}
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
                >
                  Type
                  <Icon name={getSortIcon('type')} size={16} color="currentColor" />
                </button>
              </th>
              <th className="text-right py-3 px-4">
                <button
                  onClick={() => handleSort('pnl')}
                  className="flex items-center justify-end gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth ml-auto"
                >
                  P&L
                  <Icon name={getSortIcon('pnl')} size={16} color="currentColor" />
                </button>
              </th>
              <th className="text-right py-3 px-4">
                <button
                  onClick={() => handleSort('rr')}
                  className="flex items-center justify-end gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth ml-auto"
                >
                  R:R
                  <Icon name={getSortIcon('rr')} size={16} color="currentColor" />
                </button>
              </th>
              <th className="text-right py-3 px-4">
                <button
                  onClick={() => handleSort('duration')}
                  className="flex items-center justify-end gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth ml-auto"
                >
                  Duration
                  <Icon name={getSortIcon('duration')} size={16} color="currentColor" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedTrades?.map((trade) => (
              <tr key={trade?.id} className="border-b border-border hover:bg-muted/50 transition-smooth">
                <td className="py-3 px-4 text-sm text-foreground data-text">{trade?.date}</td>
                <td className="py-3 px-4">
                  <span className="text-sm font-medium text-foreground">{trade?.pair}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/20 text-primary caption">
                    {trade?.strategy}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium caption ${
                    trade?.type === 'Long' ? 'bg-success/20 text-success' : 'bg-error/20 text-error'
                  }`}>
                    {trade?.type}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <span className={`text-sm font-semibold data-text ${
                    trade?.pnl >= 0 ? 'text-success' : 'text-error'
                  }`}>
                    {trade?.pnl >= 0 ? '+' : ''}${trade?.pnl?.toFixed(2)}
                  </span>
                </td>
                <td className="py-3 px-4 text-right text-sm text-foreground data-text">
                  1:{trade?.rr?.toFixed(2)}
                </td>
                <td className="py-3 px-4 text-right text-sm text-muted-foreground caption">
                  {trade?.duration}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4">
          <p className="text-sm text-muted-foreground caption">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredTrades?.length)} of {filteredTrades?.length} trades
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-border hover:bg-muted transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Previous page"
            >
              <Icon name="ChevronLeft" size={18} color="var(--color-foreground)" />
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-smooth ${
                      currentPage === pageNum
                        ? 'bg-primary text-primary-foreground'
                        : 'border border-border hover:bg-muted text-foreground'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-border hover:bg-muted transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Next page"
            >
              <Icon name="ChevronRight" size={18} color="var(--color-foreground)" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DetailedMetricsTable;