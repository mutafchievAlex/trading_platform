import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';


const StrategyComparisonPanel = ({ strategies }) => {
  const [selectedStrategies, setSelectedStrategies] = useState([strategies?.[0]?.name, strategies?.[1]?.name]);
  const [comparisonView, setComparisonView] = useState('bar');

  const handleStrategyToggle = (strategyName) => {
    setSelectedStrategies(prev => {
      if (prev?.includes(strategyName)) {
        return prev?.filter(s => s !== strategyName);
      }
      if (prev?.length < 3) {
        return [...prev, strategyName];
      }
      return prev;
    });
  };

  const comparisonData = [
    {
      metric: 'Win Rate',
      ...strategies?.reduce((acc, s) => ({ ...acc, [s?.name]: s?.winRate }), {})
    },
    {
      metric: 'Profit Factor',
      ...strategies?.reduce((acc, s) => ({ ...acc, [s?.name]: s?.profitFactor }), {})
    },
    {
      metric: 'Sharpe Ratio',
      ...strategies?.reduce((acc, s) => ({ ...acc, [s?.name]: s?.sharpeRatio }), {})
    },
    {
      metric: 'Max DD',
      ...strategies?.reduce((acc, s) => ({ ...acc, [s?.name]: Math.abs(s?.maxDrawdown) }), {})
    }
  ];

  const radarData = [
    {
      metric: 'Win Rate',
      ...strategies?.reduce((acc, s) => ({ ...acc, [s?.name]: s?.winRate }), {}),
      fullMark: 100
    },
    {
      metric: 'Profit Factor',
      ...strategies?.reduce((acc, s) => ({ ...acc, [s?.name]: s?.profitFactor * 20 }), {}),
      fullMark: 100
    },
    {
      metric: 'Sharpe',
      ...strategies?.reduce((acc, s) => ({ ...acc, [s?.name]: s?.sharpeRatio * 20 }), {}),
      fullMark: 100
    },
    {
      metric: 'Recovery',
      ...strategies?.reduce((acc, s) => ({ ...acc, [s?.name]: (100 - Math.abs(s?.maxDrawdown)) }), {}),
      fullMark: 100
    },
    {
      metric: 'Consistency',
      ...strategies?.reduce((acc, s) => ({ ...acc, [s?.name]: s?.consistency }), {}),
      fullMark: 100
    }
  ];

  const colors = ['var(--color-primary)', 'var(--color-accent)', 'var(--color-success)'];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 elevation-3">
          <p className="text-sm font-medium text-foreground mb-2">{payload?.[0]?.payload?.metric}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.name}: {entry?.value?.toFixed(2)}
            </p>
          ))}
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
            Strategy Comparison
          </h2>
          <p className="text-sm text-muted-foreground mt-1 caption">
            Compare performance metrics across strategies
          </p>
        </div>

        <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
          <button
            onClick={() => setComparisonView('bar')}
            className={`px-4 h-9 rounded-md text-sm font-medium transition-smooth ${
              comparisonView === 'bar' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            Bar Chart
          </button>
          <button
            onClick={() => setComparisonView('radar')}
            className={`px-4 h-9 rounded-md text-sm font-medium transition-smooth ${
              comparisonView === 'radar' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            Radar Chart
          </button>
        </div>
      </div>
      <div className="mb-6">
        <p className="text-sm text-muted-foreground mb-3 caption">
          Select up to 3 strategies to compare
        </p>
        <div className="flex flex-wrap gap-2">
          {strategies?.map((strategy) => (
            <button
              key={strategy?.name}
              onClick={() => handleStrategyToggle(strategy?.name)}
              className={`px-4 h-9 rounded-lg text-sm font-medium transition-smooth ${
                selectedStrategies?.includes(strategy?.name)
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              {strategy?.name}
            </button>
          ))}
        </div>
      </div>
      <div className="w-full h-80 md:h-96" aria-label="Strategy comparison chart">
        <ResponsiveContainer width="100%" height="100%">
          {comparisonView === 'bar' ? (
            <BarChart data={comparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis
                dataKey="metric"
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '12px' }}
              />
              <YAxis
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '12px' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '14px' }} />
              {selectedStrategies?.map((strategyName, index) => (
                <Bar
                  key={strategyName}
                  dataKey={strategyName}
                  fill={colors?.[index]}
                  radius={[4, 4, 0, 0]}
                />
              ))}
            </BarChart>
          ) : (
            <RadarChart data={radarData}>
              <PolarGrid stroke="var(--color-border)" />
              <PolarAngleAxis
                dataKey="metric"
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '12px' }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 100]}
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '10px' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '14px' }} />
              {selectedStrategies?.map((strategyName, index) => (
                <Radar
                  key={strategyName}
                  name={strategyName}
                  dataKey={strategyName}
                  stroke={colors?.[index]}
                  fill={colors?.[index]}
                  fillOpacity={0.3}
                />
              ))}
            </RadarChart>
          )}
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
        {strategies?.filter(s => selectedStrategies?.includes(s?.name))?.map((strategy, index) => (
          <div key={strategy?.name} className="p-4 rounded-lg border border-border">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: colors?.[index] }}
              />
              <h3 className="text-sm font-semibold text-foreground">{strategy?.name}</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground caption">Total Trades</span>
                <span className="text-sm font-medium text-foreground data-text">{strategy?.totalTrades}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground caption">Avg Win</span>
                <span className="text-sm font-medium text-success data-text">${strategy?.avgWin?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground caption">Avg Loss</span>
                <span className="text-sm font-medium text-error data-text">${strategy?.avgLoss?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground caption">Expectancy</span>
                <span className="text-sm font-medium text-foreground data-text">${strategy?.expectancy?.toFixed(2)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StrategyComparisonPanel;