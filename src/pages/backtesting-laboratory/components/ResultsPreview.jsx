import React from 'react';
import Icon from '../../../components/AppIcon';

const ResultsPreview = ({ results, isVisible }) => {
  if (!isVisible) return null;

  const metrics = [
    {
      label: 'Total Trades',
      value: results?.totalTrades,
      icon: 'Activity',
      color: 'text-foreground'
    },
    {
      label: 'Win Rate',
      value: `${results?.winRate}%`,
      icon: 'TrendingUp',
      color: results?.winRate >= 50 ? 'text-success' : 'text-error',
      bgColor: results?.winRate >= 50 ? 'bg-success/10' : 'bg-error/10'
    },
    {
      label: 'Net Profit',
      value: `$${results?.netProfit?.toLocaleString()}`,
      icon: 'DollarSign',
      color: results?.netProfit >= 0 ? 'text-success' : 'text-error',
      bgColor: results?.netProfit >= 0 ? 'bg-success/10' : 'bg-error/10'
    },
    {
      label: 'Max Drawdown',
      value: `${results?.maxDrawdown}%`,
      icon: 'TrendingDown',
      color: results?.maxDrawdown <= 20 ? 'text-warning' : 'text-error',
      bgColor: results?.maxDrawdown <= 20 ? 'bg-warning/10' : 'bg-error/10'
    },
    {
      label: 'Sharpe Ratio',
      value: results?.sharpeRatio?.toFixed(2),
      icon: 'BarChart3',
      color: results?.sharpeRatio >= 1 ? 'text-success' : 'text-warning',
      bgColor: results?.sharpeRatio >= 1 ? 'bg-success/10' : 'bg-warning/10'
    },
    {
      label: 'Profit Factor',
      value: results?.profitFactor?.toFixed(2),
      icon: 'Target',
      color: results?.profitFactor >= 1.5 ? 'text-success' : 'text-warning',
      bgColor: results?.profitFactor >= 1.5 ? 'bg-success/10' : 'bg-warning/10'
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
          <Icon name="PieChart" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
            Performance Metrics
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground caption">
            Key backtest results summary
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {metrics?.map((metric, index) => (
          <div 
            key={index}
            className={`p-3 md:p-4 rounded-lg border border-border ${metric?.bgColor || 'bg-muted/50'}`}
          >
            <div className="flex items-center justify-between mb-2">
              <Icon name={metric?.icon} size={18} color={`var(--color-${metric?.color?.replace('text-', '')})`} />
              <span className={`text-lg md:text-xl font-bold ${metric?.color} data-text`}>
                {metric?.value}
              </span>
            </div>
            <p className="text-xs text-muted-foreground caption">
              {metric?.label}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4 p-3 md:p-4 bg-muted/50 rounded-lg border border-border">
        <div className="flex items-start gap-2">
          <Icon name="Info" size={16} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs md:text-sm text-foreground font-medium mb-1">
              Analysis Summary
            </p>
            <p className="text-xs text-muted-foreground caption">
              Strategy shows {results?.winRate >= 50 ? 'positive' : 'negative'} win rate with {results?.profitFactor >= 1.5 ? 'strong' : 'moderate'} profit factor. 
              Maximum drawdown of {results?.maxDrawdown}% is {results?.maxDrawdown <= 20 ? 'acceptable' : 'concerning'} for risk management.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPreview;