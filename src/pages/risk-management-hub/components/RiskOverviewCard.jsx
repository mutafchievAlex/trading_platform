import React from 'react';
import Icon from '../../../components/AppIcon';

const RiskOverviewCard = ({ title, value, limit, percentage, status, icon, trend }) => {
  const getStatusColor = () => {
    if (status === 'critical') return 'text-error';
    if (status === 'warning') return 'text-warning';
    return 'text-success';
  };

  const getProgressColor = () => {
    if (status === 'critical') return 'bg-error';
    if (status === 'warning') return 'bg-warning';
    return 'bg-success';
  };

  const getTrendIcon = () => {
    if (trend === 'up') return 'TrendingUp';
    if (trend === 'down') return 'TrendingDown';
    return 'Minus';
  };

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getStatusColor()} bg-opacity-10`}>
            <Icon name={icon} size={24} color={`var(--color-${status === 'critical' ? 'error' : status === 'warning' ? 'warning' : 'success'})`} />
          </div>
          <div>
            <p className="text-sm text-muted-foreground caption">{title}</p>
            <p className={`text-2xl md:text-3xl font-heading font-bold ${getStatusColor()}`}>{value}</p>
          </div>
        </div>
        <div className={`flex items-center space-x-1 ${getStatusColor()}`}>
          <Icon name={getTrendIcon()} size={16} />
          <span className="text-sm font-medium">{percentage}%</span>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Limit: {limit}</span>
          <span className={`font-medium ${getStatusColor()}`}>{percentage}%</span>
        </div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className={`h-full ${getProgressColor()} transition-smooth`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default RiskOverviewCard;