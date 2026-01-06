import React from 'react';
import { LineChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import Icon from '../../../components/AppIcon';

const EquityCurveChart = ({ data, isVisible }) => {
  if (!isVisible) return null;

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-xs text-muted-foreground caption mb-1">
            {payload?.[0]?.payload?.date}
          </p>
          <p className="text-sm font-semibold text-foreground data-text">
            ${payload?.[0]?.value?.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center">
          <Icon name="LineChart" size={20} color="var(--color-success)" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
            Equity Curve
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground caption">
            Account balance over time
          </p>
        </div>
      </div>
      <div className="w-full h-64 md:h-80" aria-label="Equity Curve Chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="equityGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-success)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--color-success)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="date" 
              stroke="var(--color-muted-foreground)"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              style={{ fontSize: '12px' }}
              tickFormatter={(value) => `$${(value / 1000)?.toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="equity" 
              stroke="var(--color-success)" 
              strokeWidth={2}
              fill="url(#equityGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
        <div className="p-2 bg-muted/50 rounded-lg text-center">
          <p className="text-xs text-muted-foreground caption mb-1">Starting</p>
          <p className="text-sm font-semibold text-foreground data-text">
            ${data?.[0]?.equity?.toLocaleString()}
          </p>
        </div>
        <div className="p-2 bg-muted/50 rounded-lg text-center">
          <p className="text-xs text-muted-foreground caption mb-1">Ending</p>
          <p className="text-sm font-semibold text-success data-text">
            ${data?.[data?.length - 1]?.equity?.toLocaleString()}
          </p>
        </div>
        <div className="p-2 bg-muted/50 rounded-lg text-center">
          <p className="text-xs text-muted-foreground caption mb-1">Peak</p>
          <p className="text-sm font-semibold text-foreground data-text">
            ${Math.max(...data?.map(d => d?.equity))?.toLocaleString()}
          </p>
        </div>
        <div className="p-2 bg-muted/50 rounded-lg text-center">
          <p className="text-xs text-muted-foreground caption mb-1">Lowest</p>
          <p className="text-sm font-semibold text-error data-text">
            ${Math.min(...data?.map(d => d?.equity))?.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EquityCurveChart;