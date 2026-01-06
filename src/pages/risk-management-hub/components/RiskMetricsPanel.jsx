import React from 'react';
import Icon from '../../../components/AppIcon';

const RiskMetricsPanel = () => {
  const metrics = [
    {
      label: 'Current Margin Usage',
      value: '42.3%',
      subValue: '$4,230 / $10,000',
      status: 'normal',
      icon: 'Wallet'
    },
    {
      label: 'Unrealized P&L Impact',
      value: '+$1,245.80',
      subValue: '+2.49% of balance',
      status: 'positive',
      icon: 'TrendingUp'
    },
    {
      label: 'Position Correlation',
      value: '0.68',
      subValue: 'Moderate correlation',
      status: 'warning',
      icon: 'GitMerge'
    },
    {
      label: 'Volatility Exposure',
      value: 'High',
      subValue: 'ATR: 12.4 pips',
      status: 'warning',
      icon: 'Activity'
    }
  ];

  const openPositions = [
    {
      id: 'POS-001',
      pair: 'XAUUSD',
      type: 'LONG',
      size: 0.5,
      entry: 2045.30,
      current: 2048.75,
      pnl: 172.50,
      margin: 1022.65,
      correlation: 0.85
    },
    {
      id: 'POS-002',
      pair: 'XAUUSD',
      type: 'LONG',
      size: 0.3,
      entry: 2046.80,
      current: 2048.75,
      pnl: 58.50,
      margin: 613.59,
      correlation: 0.92
    },
    {
      id: 'POS-003',
      pair: 'XAUUSD',
      type: 'SHORT',
      size: 0.2,
      entry: 2049.20,
      current: 2048.75,
      pnl: 9.00,
      margin: 409.06,
      correlation: -0.88
    }
  ];

  const getStatusColor = (status) => {
    if (status === 'positive') return 'text-success';
    if (status === 'warning') return 'text-warning';
    if (status === 'negative') return 'text-error';
    return 'text-foreground';
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="card">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name="BarChart3" size={20} color="var(--color-primary)" />
          </div>
          <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">Real-Time Risk Metrics</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {metrics?.map((metric, index) => (
            <div key={index} className="p-4 bg-muted/50 rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Icon name={metric?.icon} size={18} color="var(--color-muted-foreground)" />
                  <span className="text-sm text-muted-foreground caption">{metric?.label}</span>
                </div>
              </div>
              <p className={`text-xl md:text-2xl font-heading font-bold ${getStatusColor(metric?.status)} mb-1`}>
                {metric?.value}
              </p>
              <p className="text-xs text-muted-foreground caption">{metric?.subValue}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">Position Correlation Analysis</h3>
          <div className="px-3 py-1 bg-warning/20 text-warning rounded-lg text-sm font-medium">
            Moderate Risk
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground caption">Position</th>
                <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground caption">Type</th>
                <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground caption">Size</th>
                <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground caption">P&L</th>
                <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground caption">Margin</th>
                <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground caption">Correlation</th>
              </tr>
            </thead>
            <tbody>
              {openPositions?.map((position) => (
                <tr key={position?.id} className="border-b border-border/50">
                  <td className="py-3 px-2">
                    <div>
                      <p className="text-sm font-medium text-foreground">{position?.id}</p>
                      <p className="text-xs text-muted-foreground caption">{position?.pair}</p>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      position?.type === 'LONG' ? 'bg-success/20 text-success' : 'bg-error/20 text-error'
                    }`}>
                      {position?.type}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-right text-sm text-foreground data-text">{position?.size}</td>
                  <td className="py-3 px-2 text-right">
                    <span className={`text-sm font-medium data-text ${position?.pnl >= 0 ? 'text-success' : 'text-error'}`}>
                      ${position?.pnl?.toFixed(2)}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-right text-sm text-foreground data-text">${position?.margin?.toFixed(2)}</td>
                  <td className="py-3 px-2 text-right">
                    <span className={`text-sm font-medium data-text ${
                      Math.abs(position?.correlation) > 0.8 ? 'text-error' : 
                      Math.abs(position?.correlation) > 0.6 ? 'text-warning' : 'text-success'
                    }`}>
                      {position?.correlation?.toFixed(2)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 p-3 bg-warning/10 rounded-lg border border-warning/20">
          <div className="flex items-start space-x-2">
            <Icon name="AlertTriangle" size={16} color="var(--color-warning)" className="mt-0.5" />
            <p className="text-sm text-foreground">
              High correlation detected between positions. Consider reducing exposure to correlated trades.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskMetricsPanel;