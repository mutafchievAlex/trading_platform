import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ExportPanel = ({ onExport }) => {
  const [exportFormat, setExportFormat] = useState('json');
  const [selectedMetrics, setSelectedMetrics] = useState([
    'equity',
    'trades',
    'performance',
    'drawdown'
  ]);
  const [dateRange, setDateRange] = useState('all');
  const [isExporting, setIsExporting] = useState(false);

  const metrics = [
    { id: 'equity', label: 'Equity Curve Data', icon: 'TrendingUp' },
    { id: 'trades', label: 'Trade History', icon: 'List' },
    { id: 'performance', label: 'Performance Metrics', icon: 'BarChart3' },
    { id: 'drawdown', label: 'Drawdown Analysis', icon: 'TrendingDown' },
    { id: 'monteCarlo', label: 'Monte Carlo Results', icon: 'Dices' },
    { id: 'walkForward', label: 'Walk-Forward Data', icon: 'Activity' }
  ];

  const dateRanges = [
    { value: 'all', label: 'All Time' },
    { value: '1year', label: 'Last Year' },
    { value: '6months', label: 'Last 6 Months' },
    { value: '3months', label: 'Last 3 Months' },
    { value: '1month', label: 'Last Month' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const handleMetricToggle = (metricId) => {
    setSelectedMetrics(prev => {
      if (prev?.includes(metricId)) {
        return prev?.filter(id => id !== metricId);
      }
      return [...prev, metricId];
    });
  };

  const handleExport = async () => {
    if (selectedMetrics?.length === 0) {
      return;
    }

    setIsExporting(true);
    
    setTimeout(() => {
      onExport({
        format: exportFormat,
        metrics: selectedMetrics,
        dateRange: dateRange
      });
      setIsExporting(false);
    }, 1500);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
          <Icon name="Download" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
            Export Analytics
          </h2>
          <p className="text-sm text-muted-foreground mt-1 caption">
            Download comprehensive performance reports
          </p>
        </div>
      </div>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">
            Export Format
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setExportFormat('json')}
              className={`p-4 rounded-lg border transition-smooth ${
                exportFormat === 'json' ?'border-primary bg-primary/10' :'border-border hover:bg-muted'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  name="FileJson"
                  size={24}
                  color={exportFormat === 'json' ? 'var(--color-primary)' : 'var(--color-muted-foreground)'}
                />
                <div className="text-left">
                  <p className={`text-sm font-medium ${
                    exportFormat === 'json' ? 'text-primary' : 'text-foreground'
                  }`}>
                    JSON
                  </p>
                  <p className="text-xs text-muted-foreground caption">Structured data</p>
                </div>
              </div>
            </button>

            <button
              onClick={() => setExportFormat('csv')}
              className={`p-4 rounded-lg border transition-smooth ${
                exportFormat === 'csv' ?'border-primary bg-primary/10' :'border-border hover:bg-muted'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  name="FileSpreadsheet"
                  size={24}
                  color={exportFormat === 'csv' ? 'var(--color-primary)' : 'var(--color-muted-foreground)'}
                />
                <div className="text-left">
                  <p className={`text-sm font-medium ${
                    exportFormat === 'csv' ? 'text-primary' : 'text-foreground'
                  }`}>
                    CSV
                  </p>
                  <p className="text-xs text-muted-foreground caption">Spreadsheet format</p>
                </div>
              </div>
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-3">
            Select Metrics to Export
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {metrics?.map((metric) => (
              <label
                key={metric?.id}
                className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted cursor-pointer transition-smooth"
              >
                <input
                  type="checkbox"
                  checked={selectedMetrics?.includes(metric?.id)}
                  onChange={() => handleMetricToggle(metric?.id)}
                  className="w-4 h-4 rounded border-border text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                />
                <Icon name={metric?.icon} size={18} color="var(--color-muted-foreground)" />
                <span className="text-sm text-foreground">{metric?.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-3">
            Date Range
          </label>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e?.target?.value)}
            className="w-full h-12 px-4 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background transition-smooth"
          >
            {dateRanges?.map((range) => (
              <option key={range?.value} value={range?.value}>
                {range?.label}
              </option>
            ))}
          </select>
        </div>

        {dateRange === 'custom' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Start Date
              </label>
              <input
                type="date"
                className="w-full h-12 px-4 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background transition-smooth"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                End Date
              </label>
              <input
                type="date"
                className="w-full h-12 px-4 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background transition-smooth"
              />
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-border">
          <button
            onClick={handleExport}
            disabled={selectedMetrics?.length === 0 || isExporting}
            className="w-full h-12 px-8 rounded-lg bg-primary text-primary-foreground font-medium transition-smooth hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isExporting ? (
              <>
                <Icon name="Loader2" size={20} color="currentColor" className="animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <Icon name="Download" size={20} color="currentColor" />
                Export Report
              </>
            )}
          </button>
          <p className="text-xs text-muted-foreground text-center mt-3 caption">
            {selectedMetrics?.length} metric{selectedMetrics?.length !== 1 ? 's' : ''} selected • {exportFormat?.toUpperCase()} format
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExportPanel;