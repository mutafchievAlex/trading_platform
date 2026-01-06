import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const DataRangeSelector = ({ dateRange, onDateRangeChange, timeframe, onTimeframeChange, errors }) => {
  const timeframeOptions = [
    { value: '1m', label: '1 Minute', description: 'Highest granularity, large dataset' },
    { value: '5m', label: '5 Minutes', description: 'Balanced detail and speed' },
    { value: '15m', label: '15 Minutes', description: 'Medium-term analysis' },
    { value: '1h', label: '1 Hour', description: 'Long-term trends' },
    { value: '4h', label: '4 Hours', description: 'Swing trading timeframe' },
    { value: '1d', label: '1 Day', description: 'Daily candles' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center">
          <Icon name="Calendar" size={20} color="var(--color-success)" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
            Historical Data Range
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground caption">
            Select date range and timeframe
          </p>
        </div>
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Start Date"
            type="date"
            value={dateRange?.startDate}
            onChange={(e) => onDateRangeChange('startDate', e?.target?.value)}
            error={errors?.startDate}
            description="Beginning of test period"
            max={dateRange?.endDate || new Date()?.toISOString()?.split('T')?.[0]}
            required
          />

          <Input
            label="End Date"
            type="date"
            value={dateRange?.endDate}
            onChange={(e) => onDateRangeChange('endDate', e?.target?.value)}
            error={errors?.endDate}
            description="End of test period"
            min={dateRange?.startDate}
            max={new Date()?.toISOString()?.split('T')?.[0]}
            required
          />
        </div>

        <Select
          label="Timeframe"
          description="Candle interval for backtesting"
          options={timeframeOptions}
          value={timeframe}
          onChange={onTimeframeChange}
          placeholder="Select timeframe..."
          required
        />

        <div className="p-3 md:p-4 bg-muted/50 rounded-lg border border-border">
          <div className="flex items-start gap-2">
            <Icon name="AlertCircle" size={16} color="var(--color-warning)" className="mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs md:text-sm text-foreground font-medium mb-1">
                Data Availability
              </p>
              <p className="text-xs text-muted-foreground caption">
                Historical data available from January 2020 to present. Shorter timeframes require more processing time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataRangeSelector;