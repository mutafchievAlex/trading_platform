import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SystemStatus = () => {
  const [killSwitchActive, setKillSwitchActive] = useState(false);
  const [systemMetrics, setSystemMetrics] = useState({
    brokerStatus: 'connected',
    dataFeedStatus: 'healthy',
    latency: 45,
    lastUpdate: new Date()
  });

  const brokers = [
    { name: 'MT5', status: 'connected', latency: 42 },
    { name: 'OANDA', status: 'connected', latency: 38 },
    { name: 'Interactive Brokers', status: 'warning', latency: 156 },
    { name: 'Binance', status: 'connected', latency: 51 }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemMetrics(prev => ({
        ...prev,
        latency: Math.floor(Math.random() * 100) + 30,
        lastUpdate: new Date()
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleKillSwitch = () => {
    setKillSwitchActive(!killSwitchActive);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': case'healthy':
        return 'var(--color-success)';
      case 'warning':
        return 'var(--color-warning)';
      case 'error': case'disconnected':
        return 'var(--color-error)';
      default:
        return 'var(--color-muted)';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'connected': case'healthy':
        return 'bg-success/10';
      case 'warning':
        return 'bg-warning/10';
      case 'error': case'disconnected':
        return 'bg-error/10';
      default:
        return 'bg-muted/10';
    }
  };

  return (
    <div className="space-y-3 md:space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
          <Icon name="Activity" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">System Status</h2>
          <p className="text-xs md:text-sm text-muted-foreground caption">Real-time monitoring</p>
        </div>
      </div>
      <div className="bg-card border border-border rounded-lg p-4 md:p-6">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm md:text-base font-heading font-semibold text-foreground">Broker Connectivity</h3>
              <span className="text-xs text-muted-foreground caption">
                Updated {systemMetrics?.lastUpdate?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
            </div>
            <div className="space-y-2">
              {brokers?.map((broker, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-background rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${broker?.status === 'connected' ? 'animate-pulse' : ''}`} style={{ backgroundColor: getStatusColor(broker?.status) }} />
                    <span className="text-sm md:text-base text-foreground">{broker?.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs md:text-sm text-muted-foreground caption data-text">{broker?.latency}ms</span>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded caption ${
                      broker?.status === 'connected' ? 'bg-success/20 text-success' :
                      broker?.status === 'warning'? 'bg-warning/20 text-warning' : 'bg-error/20 text-error'
                    }`}>
                      {broker?.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <h3 className="text-sm md:text-base font-heading font-semibold text-foreground mb-3">System Health</h3>
            <div className="grid grid-cols-1 gap-3">
              <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg ${getStatusBg(systemMetrics?.dataFeedStatus)} flex items-center justify-center`}>
                    <Icon name="Radio" size={16} color={getStatusColor(systemMetrics?.dataFeedStatus)} />
                  </div>
                  <span className="text-sm md:text-base text-foreground">Data Feed</span>
                </div>
                <span className={`px-2 py-0.5 text-xs font-medium rounded caption ${
                  systemMetrics?.dataFeedStatus === 'healthy' ? 'bg-success/20 text-success' : 'bg-error/20 text-error'
                }`}>
                  {systemMetrics?.dataFeedStatus}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon name="Zap" size={16} color="var(--color-primary)" />
                  </div>
                  <span className="text-sm md:text-base text-foreground">Average Latency</span>
                </div>
                <span className="text-sm md:text-base font-medium text-foreground data-text">{systemMetrics?.latency}ms</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-card border border-border rounded-lg p-4 md:p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-error/20 flex items-center justify-center flex-shrink-0">
            <Icon name="AlertTriangle" size={20} color="var(--color-error)" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm md:text-base font-heading font-semibold text-foreground mb-1">Emergency Kill Switch</h3>
            <p className="text-xs md:text-sm text-muted-foreground caption">Immediately close all positions and halt trading</p>
          </div>
        </div>

        <button
          onClick={handleKillSwitch}
          className={`w-full h-12 md:h-14 rounded-lg font-heading font-semibold text-sm md:text-base transition-smooth flex items-center justify-center gap-2 ${
            killSwitchActive
              ? 'bg-success hover:bg-success/90 text-success-foreground'
              : 'bg-error hover:bg-error/90 text-error-foreground'
          }`}
        >
          <Icon name={killSwitchActive ? 'Play' : 'Power'} size={20} color="currentColor" />
          {killSwitchActive ? 'Resume Trading' : 'Emergency Stop'}
        </button>

        {killSwitchActive && (
          <div className="mt-3 p-3 bg-warning/10 border border-warning/20 rounded-lg">
            <p className="text-xs md:text-sm text-warning caption">
              <Icon name="AlertCircle" size={14} color="var(--color-warning)" className="inline mr-1" />
              All trading activities are currently halted
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SystemStatus;