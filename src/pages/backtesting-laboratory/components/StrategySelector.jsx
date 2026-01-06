import React from 'react';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const StrategySelector = ({ selectedStrategy, onStrategyChange, strategies }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
          <Icon name="Cpu" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
            Strategy Selection
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground caption">
            Choose a strategy to backtest
          </p>
        </div>
      </div>
      <Select
        label="Trading Strategy"
        description="Select the strategy you want to test with historical data"
        options={strategies}
        value={selectedStrategy}
        onChange={onStrategyChange}
        placeholder="Select a strategy..."
        required
        className="mb-4"
      />
      {selectedStrategy && (
        <div className="mt-4 p-3 md:p-4 bg-muted/50 rounded-lg border border-border">
          <div className="flex items-start gap-2">
            <Icon name="Info" size={16} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs md:text-sm text-foreground font-medium mb-1">
                Strategy Information
              </p>
              <p className="text-xs text-muted-foreground caption">
                {strategies?.find(s => s?.value === selectedStrategy)?.description || 'No description available'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StrategySelector;