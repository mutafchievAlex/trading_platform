import React from 'react';
import Icon from '../../../components/AppIcon';

const RiskAlertsFeed = () => {
  const alerts = [
    {
      id: 1,
      type: 'critical',
      title: 'Daily Drawdown Warning',
      message: 'Current drawdown at 1.8% - approaching 2.0% limit',
      timestamp: '2026-01-05 20:15:30',
      icon: 'AlertTriangle'
    },
    {
      id: 2,
      type: 'warning',
      title: 'High Correlation Detected',
      message: 'Position correlation at 0.85 - consider diversification',
      timestamp: '2026-01-05 20:10:15',
      icon: 'GitMerge'
    },
    {
      id: 3,
      type: 'info',
      title: 'Margin Usage Update',
      message: 'Margin usage increased to 42.3% from 38.5%',
      timestamp: '2026-01-05 20:05:45',
      icon: 'Info'
    },
    {
      id: 4,
      type: 'warning',
      title: 'Volatility Spike',
      message: 'ATR increased by 25% in last 15 minutes',
      timestamp: '2026-01-05 19:58:20',
      icon: 'Activity'
    },
    {
      id: 5,
      type: 'success',
      title: 'Risk Limit Adjusted',
      message: 'Daily drawdown limit successfully updated to 2.0%',
      timestamp: '2026-01-05 19:45:10',
      icon: 'CheckCircle'
    },
    {
      id: 6,
      type: 'critical',
      title: 'Max Positions Reached',
      message: 'Maximum concurrent positions limit (3) reached',
      timestamp: '2026-01-05 19:30:55',
      icon: 'AlertCircle'
    }
  ];

  const getAlertStyles = (type) => {
    switch (type) {
      case 'critical':
        return {
          bg: 'bg-error/10',
          border: 'border-error/20',
          icon: 'var(--color-error)',
          text: 'text-error'
        };
      case 'warning':
        return {
          bg: 'bg-warning/10',
          border: 'border-warning/20',
          icon: 'var(--color-warning)',
          text: 'text-warning'
        };
      case 'success':
        return {
          bg: 'bg-success/10',
          border: 'border-success/20',
          icon: 'var(--color-success)',
          text: 'text-success'
        };
      default:
        return {
          bg: 'bg-primary/10',
          border: 'border-primary/20',
          icon: 'var(--color-primary)',
          text: 'text-primary'
        };
    }
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name="Bell" size={20} color="var(--color-primary)" />
          </div>
          <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">Risk Alerts</h2>
        </div>
        <div className="px-3 py-1 bg-error/20 text-error rounded-lg text-sm font-medium">
          2 Critical
        </div>
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-custom">
        {alerts?.map((alert) => {
          const styles = getAlertStyles(alert?.type);
          return (
            <div 
              key={alert?.id} 
              className={`p-4 ${styles?.bg} border ${styles?.border} rounded-lg transition-smooth hover:shadow-md`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-8 h-8 rounded-lg ${styles?.bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon name={alert?.icon} size={18} color={styles?.icon} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className={`text-sm font-semibold ${styles?.text}`}>{alert?.title}</h3>
                    <span className="text-xs text-muted-foreground caption whitespace-nowrap ml-2">
                      {new Date(alert.timestamp)?.toLocaleTimeString('en-US', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </span>
                  </div>
                  <p className="text-sm text-foreground">{alert?.message}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RiskAlertsFeed;