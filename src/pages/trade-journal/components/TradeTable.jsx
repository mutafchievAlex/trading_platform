import React from 'react';
import Icon from '../../../components/AppIcon';
import TradeRow from './TradeRow';

const TradeTable = ({ trades, sortConfig, onSort, onTagUpdate, onNoteUpdate }) => {
  const handleSort = (field) => {
    const direction =
      sortConfig?.field === field && sortConfig?.direction === 'asc' ? 'desc' : 'asc';
    onSort({ field, direction });
  };

  const SortIcon = ({ field }) => {
    if (sortConfig?.field !== field) {
      return <Icon name="ChevronsUpDown" size={16} color="var(--color-muted-foreground)" />;
    }
    return (
      <Icon
        name={sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'}
        size={16}
        color="var(--color-primary)"
      />
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto scrollbar-custom">
        <table className="w-full min-w-[1000px]">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="px-4 py-3 text-left w-12"></th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('entryTime')}
                  className="flex items-center space-x-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-smooth caption"
                >
                  <span>ENTRY/EXIT TIME</span>
                  <SortIcon field="entryTime" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('symbol')}
                  className="flex items-center space-x-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-smooth caption"
                >
                  <span>SYMBOL</span>
                  <SortIcon field="symbol" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('size')}
                  className="flex items-center space-x-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-smooth caption"
                >
                  <span>SIZE</span>
                  <SortIcon field="size" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('entryPrice')}
                  className="flex items-center space-x-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-smooth caption"
                >
                  <span>ENTRY/EXIT PRICE</span>
                  <SortIcon field="entryPrice" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('pnl')}
                  className="flex items-center space-x-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-smooth caption"
                >
                  <span>P&L</span>
                  <SortIcon field="pnl" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('strategy')}
                  className="flex items-center space-x-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-smooth caption"
                >
                  <span>STRATEGY</span>
                  <SortIcon field="strategy" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <span className="text-xs font-medium text-muted-foreground caption">TAGS/NOTES</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {trades?.length === 0 ? (
              <tr>
                <td colSpan="8" className="px-4 py-12 text-center">
                  <div className="flex flex-col items-center space-y-3">
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                      <Icon name="FileText" size={32} color="var(--color-muted-foreground)" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground mb-1">No trades found</p>
                      <p className="text-xs text-muted-foreground caption">
                        Try adjusting your filters to see more results
                      </p>
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              trades?.map((trade) => (
                <TradeRow
                  key={trade?.id}
                  trade={trade}
                  onTagUpdate={onTagUpdate}
                  onNoteUpdate={onNoteUpdate}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TradeTable;