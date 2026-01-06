import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsCard = ({ title, value, subtitle, trend, trendValue, icon, iconColor, valueColor }) => {
  const getTrendIcon = () => {
    if (trend === 'up') return 'TrendingUp';
    if (trend === 'down') return 'TrendingDown';
    return 'Minus';
  };

  const getTrendColor = () => {
    if (trend === 'up') return 'var(--color-success)';
    if (trend === 'down') return 'var(--color-error)';
    return 'var(--color-muted-foreground)';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6 transition-smooth hover:elevation-2">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-muted-foreground caption mb-1">{title}</p>
          <h3 className={`text-2xl md:text-3xl font-heading font-bold ${valueColor || 'text-foreground'} data-text truncate`}>
            {value}
          </h3>
        </div>
        <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center flex-shrink-0 ml-3`} style={{ backgroundColor: `${iconColor}20` }}>
          <Icon name={icon} size={20} color={iconColor} />
        </div>
      </div>

      {subtitle && (
        <p className="text-xs text-muted-foreground caption mb-3">{subtitle}</p>
      )}

      {trendValue && (
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <Icon name={getTrendIcon()} size={16} color={getTrendColor()} />
            <span className="text-sm font-medium data-text" style={{ color: getTrendColor() }}>
              {trendValue}
            </span>
          </div>
          <span className="text-xs text-muted-foreground caption">vs last period</span>
        </div>
      )}
    </div>
  );
};

export default MetricsCard;