import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const AccountSummary = () => {
  const [accountData, setAccountData] = useState({
    balance: 50000.00,
    equity: 51245.32,
    margin: 2500.00,
    freeMargin: 48745.32,
    marginLevel: 2049.81,
    dailyPnL: 1245.32,
    dailyPnLPercent: 2.49
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setAccountData(prev => ({
        ...prev,
        equity: parseFloat((prev?.equity + (Math.random() * 100 - 50))?.toFixed(2)),
        dailyPnL: parseFloat((prev?.dailyPnL + (Math.random() * 10 - 5))?.toFixed(2)),
        dailyPnLPercent: parseFloat((((prev?.dailyPnL + (Math.random() * 10 - 5)) / prev?.balance) * 100)?.toFixed(2))
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const metrics = [
    {
      label: 'Balance',
      value: `$${accountData?.balance?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: 'Wallet',
      color: 'var(--color-primary)',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Equity',
      value: `$${accountData?.equity?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: 'TrendingUp',
      color: 'var(--color-success)',
      bgColor: 'bg-success/10',
      change: accountData?.equity - accountData?.balance,
      changePercent: ((accountData?.equity - accountData?.balance) / accountData?.balance * 100)?.toFixed(2)
    },
    {
      label: 'Margin Used',
      value: `$${accountData?.margin?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: 'Shield',
      color: 'var(--color-warning)',
      bgColor: 'bg-warning/10',
      subValue: `${((accountData?.margin / accountData?.equity) * 100)?.toFixed(1)}% of equity`
    },
    {
      label: 'Free Margin',
      value: `$${accountData?.freeMargin?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: 'DollarSign',
      color: 'var(--color-accent)',
      bgColor: 'bg-accent/10'
    },
    {
      label: 'Margin Level',
      value: `${accountData?.marginLevel?.toFixed(2)}%`,
      icon: 'Activity',
      color: accountData?.marginLevel > 1000 ? 'var(--color-success)' : accountData?.marginLevel > 500 ? 'var(--color-warning)' : 'var(--color-error)',
      bgColor: accountData?.marginLevel > 1000 ? 'bg-success/10' : accountData?.marginLevel > 500 ? 'bg-warning/10' : 'bg-error/10',
      status: accountData?.marginLevel > 1000 ? 'Healthy' : accountData?.marginLevel > 500 ? 'Caution' : 'Critical'
    },
    {
      label: 'Daily P&L',
      value: `${accountData?.dailyPnL >= 0 ? '+' : ''}$${Math.abs(accountData?.dailyPnL)?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: accountData?.dailyPnL >= 0 ? 'TrendingUp' : 'TrendingDown',
      color: accountData?.dailyPnL >= 0 ? 'var(--color-success)' : 'var(--color-error)',
      bgColor: accountData?.dailyPnL >= 0 ? 'bg-success/10' : 'bg-error/10',
      subValue: `${accountData?.dailyPnLPercent >= 0 ? '+' : ''}${accountData?.dailyPnLPercent}%`
    }
  ];

  return (
    <div className="space-y-3 md:space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
          <Icon name="Wallet" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">Account Summary</h2>
          <p className="text-xs md:text-sm text-muted-foreground caption">Real-time account metrics</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 md:gap-4">
        {metrics?.map((metric, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-4 transition-smooth hover:elevation-2">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className={`w-10 h-10 rounded-lg ${metric?.bgColor} flex items-center justify-center flex-shrink-0`}>
                  <Icon name={metric?.icon} size={18} color={metric?.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs md:text-sm text-muted-foreground caption mb-1">{metric?.label}</p>
                  <p className="text-base md:text-lg font-heading font-bold text-foreground data-text truncate">{metric?.value}</p>
                  {metric?.subValue && (
                    <p className="text-xs text-muted-foreground caption mt-1">{metric?.subValue}</p>
                  )}
                  {metric?.status && (
                    <span className={`inline-block px-2 py-0.5 mt-2 text-xs font-medium rounded caption ${
                      metric?.status === 'Healthy' ? 'bg-success/20 text-success' :
                      metric?.status === 'Caution'? 'bg-warning/20 text-warning' : 'bg-error/20 text-error'
                    }`}>
                      {metric?.status}
                    </span>
                  )}
                </div>
              </div>
              {metric?.change !== undefined && (
                <div className="text-right flex-shrink-0 ml-2">
                  <p className={`text-sm md:text-base font-medium ${metric?.change >= 0 ? 'text-success' : 'text-error'}`}>
                    {metric?.change >= 0 ? '+' : ''}{metric?.change?.toFixed(2)}
                  </p>
                  <p className={`text-xs caption ${metric?.change >= 0 ? 'text-success' : 'text-error'}`}>
                    {metric?.changePercent >= 0 ? '+' : ''}{metric?.changePercent}%
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AccountSummary;