import React from 'react';
import Icon from '../../../components/AppIcon';

const TradeSummary = ({ summary }) => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    })?.format(value);
  };

  const summaryCards = [
    {
      label: 'Total P&L',
      value: formatCurrency(summary?.totalPnL),
      icon: 'TrendingUp',
      color: summary?.totalPnL >= 0 ? 'success' : 'error',
      change: `${summary?.totalPnL >= 0 ? '+' : ''}${summary?.pnlPercentage?.toFixed(2)}%`
    },
    {
      label: 'Win Rate',
      value: `${summary?.winRate?.toFixed(1)}%`,
      icon: 'Target',
      color: summary?.winRate >= 50 ? 'success' : 'warning',
      change: `${summary?.winningTrades}/${summary?.totalTrades} trades`
    },
    {
      label: 'Avg Trade Duration',
      value: summary?.avgDuration,
      icon: 'Clock',
      color: 'primary',
      change: `${summary?.totalTrades} total trades`
    },
    {
      label: 'Risk/Reward Ratio',
      value: summary?.avgRiskReward,
      icon: 'Scale',
      color: parseFloat(summary?.avgRiskReward?.split(':')?.[1]) >= 2 ? 'success' : 'warning',
      change: `Avg: ${summary?.avgRiskReward}`
    }
  ];

  const getColorClass = (color) => {
    const colorMap = {
      success: 'text-success',
      error: 'text-error',
      warning: 'text-warning',
      primary: 'text-primary'
    };
    return colorMap?.[color] || 'text-foreground';
  };

  const getBgColorClass = (color) => {
    const colorMap = {
      success: 'bg-success/20',
      error: 'bg-error/20',
      warning: 'bg-warning/20',
      primary: 'bg-primary/20'
    };
    return colorMap?.[color] || 'bg-muted';
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {summaryCards?.map((card, index) => (
        <div key={index} className="bg-card border border-border rounded-lg p-4 md:p-6">
          <div className="flex items-start justify-between mb-3">
            <div className={`w-10 h-10 rounded-lg ${getBgColorClass(card?.color)} flex items-center justify-center`}>
              <Icon name={card?.icon} size={20} color={`var(--color-${card?.color})`} />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground caption">{card?.label}</p>
            <p className={`text-xl md:text-2xl font-heading font-bold ${getColorClass(card?.color)} data-text`}>
              {card?.value}
            </p>
            <p className="text-xs text-muted-foreground caption">{card?.change}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TradeSummary;