import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import Icon from '../../../components/AppIcon';

const EquityCurveChart = ({ data, drawdownData, selectedPeriod, onPeriodChange }) => {
  const [showDrawdown, setShowDrawdown] = useState(true);
  const [chartType, setChartType] = useState('line');
  const [zoomLevel, setZoomLevel] = useState(100);

  const periods = [
    { label: '1M', value: '1month' },
    { label: '3M', value: '3months' },
    { label: '6M', value: '6months' },
    { label: '1Y', value: '1year' },
    { label: 'ALL', value: 'all' }
  ];

  const handleZoomIn = () => {
    if (zoomLevel < 200) setZoomLevel(prev => prev + 20);
  };

  const handleZoomOut = () => {
    if (zoomLevel > 60) setZoomLevel(prev => prev - 20);
  };

  const handleResetZoom = () => {
    setZoomLevel(100);
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-4 elevation-3">
          <p className="text-sm font-medium text-foreground mb-2">
            {payload?.[0]?.payload?.date}
          </p>
          <div className="space-y-1">
            <p className="text-sm text-success">
              Equity: ${payload?.[0]?.value?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            {showDrawdown && payload?.[1] && (
              <p className="text-sm text-error">
                Drawdown: {payload?.[1]?.value?.toFixed(2)}%
              </p>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
            Equity Curve Analysis
          </h2>
          <p className="text-sm text-muted-foreground mt-1 caption">
            Track portfolio performance over time with drawdown overlay
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
            {periods?.map((period) => (
              <button
                key={period?.value}
                onClick={() => onPeriodChange(period?.value)}
                className={`px-3 md:px-4 h-8 md:h-9 rounded-md text-xs md:text-sm font-medium transition-smooth ${
                  selectedPeriod === period?.value
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {period?.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleZoomOut}
              disabled={zoomLevel <= 60}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-border hover:bg-muted transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Zoom out"
            >
              <Icon name="ZoomOut" size={18} color="var(--color-foreground)" />
            </button>
            <button
              onClick={handleResetZoom}
              className="px-3 h-9 flex items-center justify-center rounded-lg border border-border hover:bg-muted transition-smooth text-xs font-medium data-text"
            >
              {zoomLevel}%
            </button>
            <button
              onClick={handleZoomIn}
              disabled={zoomLevel >= 200}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-border hover:bg-muted transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Zoom in"
            >
              <Icon name="ZoomIn" size={18} color="var(--color-foreground)" />
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-4 mb-6">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setChartType('line')}
            className={`px-4 h-9 rounded-lg text-sm font-medium transition-smooth ${
              chartType === 'line' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            Line Chart
          </button>
          <button
            onClick={() => setChartType('area')}
            className={`px-4 h-9 rounded-lg text-sm font-medium transition-smooth ${
              chartType === 'area' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            Area Chart
          </button>
        </div>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showDrawdown}
            onChange={(e) => setShowDrawdown(e?.target?.checked)}
            className="w-4 h-4 rounded border-border text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
          />
          <span className="text-sm text-foreground">Show Drawdown Overlay</span>
        </label>
      </div>
      <div className="w-full h-80 md:h-96 lg:h-[500px]" aria-label="Equity curve and drawdown chart">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' ? (
            <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis
                dataKey="date"
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '12px' }}
              />
              <YAxis
                yAxisId="left"
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '12px' }}
                tickFormatter={(value) => `$${(value / 1000)?.toFixed(0)}k`}
              />
              {showDrawdown && (
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="var(--color-error)"
                  style={{ fontSize: '12px' }}
                  tickFormatter={(value) => `${value}%`}
                />
              )}
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: '14px' }}
                iconType="line"
              />
              <ReferenceLine
                yAxisId="left"
                y={data?.[0]?.equity || 0}
                stroke="var(--color-muted-foreground)"
                strokeDasharray="3 3"
                label={{ value: 'Initial Balance', position: 'insideTopRight', fill: 'var(--color-muted-foreground)', fontSize: 12 }}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="equity"
                stroke="var(--color-success)"
                strokeWidth={2}
                dot={false}
                name="Equity"
              />
              {showDrawdown && (
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="drawdown"
                  stroke="var(--color-error)"
                  strokeWidth={2}
                  dot={false}
                  name="Drawdown %"
                />
              )}
            </LineChart>
          ) : (
            <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <defs>
                <linearGradient id="equityGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-success)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--color-success)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis
                dataKey="date"
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '12px' }}
              />
              <YAxis
                yAxisId="left"
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '12px' }}
                tickFormatter={(value) => `$${(value / 1000)?.toFixed(0)}k`}
              />
              {showDrawdown && (
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="var(--color-error)"
                  style={{ fontSize: '12px' }}
                  tickFormatter={(value) => `${value}%`}
                />
              )}
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: '14px' }}
                iconType="line"
              />
              <ReferenceLine
                yAxisId="left"
                y={data?.[0]?.equity || 0}
                stroke="var(--color-muted-foreground)"
                strokeDasharray="3 3"
                label={{ value: 'Initial Balance', position: 'insideTopRight', fill: 'var(--color-muted-foreground)', fontSize: 12 }}
              />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="equity"
                stroke="var(--color-success)"
                strokeWidth={2}
                fill="url(#equityGradient)"
                name="Equity"
              />
              {showDrawdown && (
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="drawdown"
                  stroke="var(--color-error)"
                  strokeWidth={2}
                  dot={false}
                  name="Drawdown %"
                />
              )}
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
        <div>
          <p className="text-xs text-muted-foreground caption mb-1">Peak Equity</p>
          <p className="text-lg md:text-xl font-semibold text-success data-text">
            ${Math.max(...data?.map(d => d?.equity))?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground caption mb-1">Current Equity</p>
          <p className="text-lg md:text-xl font-semibold text-foreground data-text">
            ${data?.[data?.length - 1]?.equity?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground caption mb-1">Max Drawdown</p>
          <p className="text-lg md:text-xl font-semibold text-error data-text">
            {Math.min(...data?.map(d => d?.drawdown))?.toFixed(2)}%
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground caption mb-1">Total Return</p>
          <p className="text-lg md:text-xl font-semibold text-success data-text">
            +{(((data?.[data?.length - 1]?.equity - data?.[0]?.equity) / data?.[0]?.equity) * 100)?.toFixed(2)}%
          </p>
        </div>
      </div>
    </div>
  );
};

export default EquityCurveChart;