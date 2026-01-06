import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const TradeFilters = ({ onFilterChange, totalTrades, filteredCount }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState({
    dateFrom: '',
    dateTo: '',
    strategy: 'all',
    outcome: 'all',
    profitLoss: 'all',
    symbol: 'all',
    direction: 'all'
  });

  const strategyOptions = [
    { value: 'all', label: 'All Strategies' },
    { value: 'trend-following', label: 'Trend Following' },
    { value: 'mean-reversion', label: 'Mean Reversion' },
    { value: 'volatility-breakout', label: 'Volatility Breakout' },
    { value: 'smc', label: 'Smart Money Concepts' }
  ];

  const outcomeOptions = [
    { value: 'all', label: 'All Outcomes' },
    { value: 'win', label: 'Winning Trades' },
    { value: 'loss', label: 'Losing Trades' },
    { value: 'breakeven', label: 'Breakeven Trades' }
  ];

  const profitLossOptions = [
    { value: 'all', label: 'All P&L' },
    { value: 'profit-high', label: 'Profit > $500' },
    { value: 'profit-medium', label: 'Profit $100-$500' },
    { value: 'profit-low', label: 'Profit < $100' },
    { value: 'loss-low', label: 'Loss < $100' },
    { value: 'loss-medium', label: 'Loss $100-$500' },
    { value: 'loss-high', label: 'Loss > $500' }
  ];

  const symbolOptions = [
    { value: 'all', label: 'All Symbols' },
    { value: 'XAUUSD', label: 'XAUUSD' }
  ];

  const directionOptions = [
    { value: 'all', label: 'All Directions' },
    { value: 'long', label: 'Long' },
    { value: 'short', label: 'Short' }
  ];

  const handleFilterChange = (field, value) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    const resetFilters = {
      dateFrom: '',
      dateTo: '',
      strategy: 'all',
      outcome: 'all',
      profitLoss: 'all',
      symbol: 'all',
      direction: 'all'
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  const activeFilterCount = Object.values(filters)?.filter(
    (value) => value !== 'all' && value !== ''
  )?.length;

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={20} color="var(--color-primary)" />
          <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
            Filter Trades
          </h3>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 text-xs font-medium bg-primary/20 text-primary rounded caption">
              {activeFilterCount} active
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs md:text-sm text-muted-foreground caption">
            {filteredCount} of {totalTrades} trades
          </span>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted transition-smooth"
            aria-label={isExpanded ? 'Collapse filters' : 'Expand filters'}
          >
            <Icon
              name={isExpanded ? 'ChevronUp' : 'ChevronDown'}
              size={20}
              color="var(--color-foreground)"
            />
          </button>
        </div>
      </div>
      <div className={`${isExpanded ? 'block' : 'hidden'} lg:block space-y-4`}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Input
            type="date"
            label="From Date"
            value={filters?.dateFrom}
            onChange={(e) => handleFilterChange('dateFrom', e?.target?.value)}
          />
          <Input
            type="date"
            label="To Date"
            value={filters?.dateTo}
            onChange={(e) => handleFilterChange('dateTo', e?.target?.value)}
          />
          <Select
            label="Strategy"
            options={strategyOptions}
            value={filters?.strategy}
            onChange={(value) => handleFilterChange('strategy', value)}
          />
          <Select
            label="Outcome"
            options={outcomeOptions}
            value={filters?.outcome}
            onChange={(value) => handleFilterChange('outcome', value)}
          />
          <Select
            label="Profit/Loss Range"
            options={profitLossOptions}
            value={filters?.profitLoss}
            onChange={(value) => handleFilterChange('profitLoss', value)}
          />
          <Select
            label="Symbol"
            options={symbolOptions}
            value={filters?.symbol}
            onChange={(value) => handleFilterChange('symbol', value)}
          />
          <Select
            label="Direction"
            options={directionOptions}
            value={filters?.direction}
            onChange={(value) => handleFilterChange('direction', value)}
          />
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end space-y-2 sm:space-y-0 sm:space-x-3 pt-2">
          <Button variant="outline" onClick={handleReset} iconName="RotateCcw" iconPosition="left">
            Reset Filters
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TradeFilters;