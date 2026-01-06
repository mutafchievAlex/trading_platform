import React from 'react';
import Icon from '../../../components/AppIcon';

const StrategyPerformanceOverview = ({ strategies }) => {
  const calculateTotalMetrics = () => {
    const enabled = strategies?.filter(s => s?.enabled);
    const totalTrades = enabled?.reduce((sum, s) => sum + s?.metrics?.totalTrades, 0);
    const avgWinRate = enabled?.length > 0
      ? enabled?.reduce((sum, s) => sum + s?.metrics?.winRate, 0) / enabled?.length
      : 0;
    const avgProfitFactor = enabled?.length > 0
      ? enabled?.reduce((sum, s) => sum + s?.metrics?.profitFactor, 0) / enabled?.length
      : 0;
    const maxDrawdown = Math.max(...enabled?.map(s => s?.metrics?.maxDrawdown), 0);

    return {
      totalTrades,
      avgWinRate: avgWinRate?.toFixed(1),
      avgProfitFactor: avgProfitFactor?.toFixed(2),
      maxDrawdown: maxDrawdown?.toFixed(1)
    };
  };

  const metrics = calculateTotalMetrics();

  const metricCards = [
    {
      label: 'Total Trades',
      value: metrics?.totalTrades,
      icon: 'Activity',
      color: 'text-primary',
      bgColor: 'bg-primary/20'
    },
    {
      label: 'Avg Win Rate',
      value: `${metrics?.avgWinRate}%`,
      icon: 'TrendingUp',
      color: 'text-success',
      bgColor: 'bg-success/20'
    },
    {
      label: 'Avg Profit Factor',
      value: metrics?.avgProfitFactor,
      icon: 'Target',
      color: 'text-warning',
      bgColor: 'bg-warning/20'
    },
    {
      label: 'Max Drawdown',
      value: `${metrics?.maxDrawdown}%`,
      icon: 'TrendingDown',
      color: 'text-error',
      bgColor: 'bg-error/20'
    }
  ];

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Performance Overview
        </h3>
        <span className="text-xs text-muted-foreground caption">
          Last 30 days
        </span>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {metricCards?.map((metric, index) => (
          <div key={index} className="bg-muted rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg ${metric?.bgColor} flex items-center justify-center`}>
                <Icon name={metric?.icon} size={20} color={`var(--color-${metric?.color?.split('-')?.[1]})`} />
              </div>
            </div>
            <p className="text-xs text-muted-foreground caption mb-1">{metric?.label}</p>
            <p className={`text-xl md:text-2xl font-heading font-bold ${metric?.color} data-text`}>
              {metric?.value}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Active Strategies</span>
          <span className="text-foreground font-medium">
            {strategies?.filter(s => s?.enabled)?.length} / {strategies?.length}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StrategyPerformanceOverview;