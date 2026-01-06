import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      label: 'Strategy Control',
      description: 'Manage trading strategies',
      icon: 'Cpu',
      color: 'var(--color-primary)',
      bgColor: 'bg-primary/10',
      path: '/strategy-control-center'
    },
    {
      label: 'Risk Management',
      description: 'Configure risk limits',
      icon: 'Shield',
      color: 'var(--color-warning)',
      bgColor: 'bg-warning/10',
      path: '/risk-management-hub'
    },
    {
      label: 'Backtesting',
      description: 'Test strategies',
      icon: 'FlaskConical',
      color: 'var(--color-accent)',
      bgColor: 'bg-accent/10',
      path: '/backtesting-laboratory'
    },
    {
      label: 'Performance',
      description: 'View analytics',
      icon: 'LineChart',
      color: 'var(--color-success)',
      bgColor: 'bg-success/10',
      path: '/performance-analytics'
    },
    {
      label: 'Trade Journal',
      description: 'Review trade history',
      icon: 'BookOpen',
      color: 'var(--color-secondary)',
      bgColor: 'bg-secondary/10',
      path: '/trade-journal'
    },
    {
      label: 'Live Trading',
      description: 'Execute trades',
      icon: 'TrendingUp',
      color: 'var(--color-error)',
      bgColor: 'bg-error/10',
      path: '/live-trading-interface'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
          <Icon name="Zap" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">Quick Actions</h2>
          <p className="text-xs md:text-sm text-muted-foreground caption">Navigate to key features</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {actions?.map((action, index) => (
          <button
            key={index}
            onClick={() => navigate(action?.path)}
            className="p-4 bg-background border border-border rounded-lg transition-smooth hover:elevation-2 hover:border-primary/50 text-left group"
          >
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg ${action?.bgColor} flex items-center justify-center mb-3 group-hover:scale-110 transition-smooth`}>
              <Icon name={action?.icon} size={20} color={action?.color} />
            </div>
            <h3 className="text-sm md:text-base font-heading font-semibold text-foreground mb-1">
              {action?.label}
            </h3>
            <p className="text-xs text-muted-foreground caption">
              {action?.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;