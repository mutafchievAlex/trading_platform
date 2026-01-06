import React, { useState } from 'react';
import Sidebar from '../../components/ui/Sidebar';
import MobileTabBar from '../../components/ui/MobileTabBar';
import Icon from '../../components/AppIcon';
import BrokerConnectionCard from './components/BrokerConnectionCard';
import EnvironmentSwitcher from './components/EnvironmentSwitcher';
import YAMLEditor from './components/YAMLEditor';
import SystemHealthMonitor from './components/SystemHealthMonitor';
import SecuritySettings from './components/SecuritySettings';
import BackupRestore from './components/BackupRestore';

const SystemConfiguration = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('brokers');
  const [currentEnvironment, setCurrentEnvironment] = useState('demo');

  const [brokers, setBrokers] = useState([
    {
      id: 'mt5',
      name: 'MetaTrader 5',
      status: 'connected',
      latency: 45,
      lastPing: '2 seconds ago',
      uptime: '99.8%',
      apiKey: '••••••••••••••••',
      apiSecret: '••••••••••••••••',
      accountId: 'MT5-12345678'
    },
    {
      id: 'oanda',
      name: 'OANDA',
      status: 'connected',
      latency: 38,
      lastPing: '1 second ago',
      uptime: '99.9%',
      apiKey: '••••••••••••••••',
      apiSecret: '••••••••••••••••',
      accountId: 'OANDA-87654321'
    },
    {
      id: 'ib',
      name: 'Interactive Brokers',
      status: 'disconnected',
      latency: 0,
      lastPing: 'Never',
      uptime: '0%',
      apiKey: '',
      apiSecret: '',
      accountId: ''
    },
    {
      id: 'binance',
      name: 'Binance',
      status: 'testing',
      latency: 0,
      lastPing: 'Testing...',
      uptime: '0%',
      apiKey: '••••••••••••••••',
      apiSecret: '••••••••••••••••',
      accountId: 'BINANCE-11223344'
    }
  ]);

  const [strategyConfig] = useState(`# Strategy Configuration
strategies:
  trend_following:
    enabled: true
    ema_fast: 20
    ema_slow: 50
    ema_trend: 200
    atr_multiplier: 2.0
    risk_reward: 2.5
    
  mean_reversion:
    enabled: true
    rsi_period: 14
    rsi_oversold: 30
    rsi_overbought: 70
    vwap_deviation: 1.5
    
  volatility_breakout:
    enabled: false
    asian_range_hours: 8
    atr_expansion: 1.8
    breakout_confirmation: true

risk_management:
  max_risk_per_trade: 0.5
  max_daily_drawdown: 2.0
  max_trades_per_day: 10
  max_trades_per_session: 5`);

  const [systemConfig] = useState(`# System Configuration
trading:
  default_timeframe: M5
  analysis_timeframes: [M1, M5, M15, H1]
  max_slippage_pips: 2
  max_spread_pips: 3
  
execution:
  order_type: market
  partial_fills: true
  retry_attempts: 3
  timeout_seconds: 30
  
logging:
  level: INFO
  retention_days: 90
  audit_trail: true
  
websocket:
  reconnect_attempts: 5
  heartbeat_interval: 30
  buffer_size: 1000`);

  const [healthData] = useState([
    {
      name: 'Database Connection',
      status: 'healthy',
      lastCheck: '5 seconds ago',
      metrics: [
        { label: 'Response Time', value: '12ms' },
        { label: 'Active Connections', value: '8/20' },
        { label: 'Query Rate', value: '45/min' }
      ]
    },
    {
      name: 'WebSocket Server',
      status: 'healthy',
      lastCheck: '3 seconds ago',
      metrics: [
        { label: 'Active Connections', value: '156' },
        { label: 'Messages/sec', value: '342' },
        { label: 'Latency', value: '8ms' }
      ]
    },
    {
      name: 'Data Feed Service',
      status: 'degraded',
      lastCheck: '1 minute ago',
      metrics: [
        { label: 'Tick Rate', value: '85/sec' },
        { label: 'Missed Ticks', value: '12' },
        { label: 'Reconnects', value: '2' }
      ]
    },
    {
      name: 'Background Jobs',
      status: 'healthy',
      lastCheck: '10 seconds ago',
      metrics: [
        { label: 'Active Jobs', value: '4' },
        { label: 'Queue Size', value: '23' },
        { label: 'Success Rate', value: '99.2%' }
      ]
    }
  ]);

  const [securitySettings, setSecuritySettings] = useState({
    sessionTimeout: 30,
    maxLoginAttempts: 5,
    passwordExpiry: 90,
    twoFactorEnabled: true,
    ipWhitelistEnabled: false,
    auditLoggingEnabled: true,
    rateLimitingEnabled: true
  });

  const [backups] = useState([
    {
      id: 'backup-1',
      name: 'Pre-Live Trading Configuration',
      date: 'January 5, 2026 18:30',
      size: '2.4 MB',
      version: '2.1.0'
    },
    {
      id: 'backup-2',
      name: 'Strategy Update Backup',
      date: 'January 4, 2026 14:15',
      size: '2.3 MB',
      version: '2.0.5'
    },
    {
      id: 'backup-3',
      name: 'Initial Setup Configuration',
      date: 'January 1, 2026 09:00',
      size: '2.1 MB',
      version: '2.0.0'
    }
  ]);

  const tabs = [
    { id: 'brokers', label: 'Broker Connections', icon: 'Database' },
    { id: 'environment', label: 'Environment', icon: 'RefreshCw' },
    { id: 'strategy', label: 'Strategy Config', icon: 'FileCode' },
    { id: 'system', label: 'System Config', icon: 'Settings' },
    { id: 'health', label: 'System Health', icon: 'Activity' },
    { id: 'security', label: 'Security', icon: 'Shield' },
    { id: 'backup', label: 'Backup & Restore', icon: 'Database' }
  ];

  const handleTestConnection = (brokerId) => {
    setBrokers(prev =>
      prev?.map(broker =>
        broker?.id === brokerId ? { ...broker, status: 'testing' } : broker
      )
    );
    setTimeout(() => {
      setBrokers(prev =>
        prev?.map(broker =>
          broker?.id === brokerId
            ? { ...broker, status: 'connected', latency: Math.floor(Math.random() * 50) + 30, lastPing: 'Just now', uptime: '100%' }
            : broker
        )
      );
    }, 2000);
  };

  const handleSaveBroker = (brokerId, credentials) => {
    setBrokers(prev =>
      prev?.map(broker =>
        broker?.id === brokerId ? { ...broker, ...credentials } : broker
      )
    );
  };

  const handleDisconnect = (brokerId) => {
    setBrokers(prev =>
      prev?.map(broker =>
        broker?.id === brokerId
          ? { ...broker, status: 'disconnected', latency: 0, lastPing: 'Disconnected', uptime: '0%' }
          : broker
      )
    );
  };

  const handleEnvironmentSwitch = (envId) => {
    setCurrentEnvironment(envId);
  };

  const handleValidateYAML = (content) => {
    try {
      const lines = content?.split('\n');
      const hasValidStructure = lines?.some(line => line?.includes(':'));
      if (hasValidStructure) {
        return { valid: true, message: 'Valid YAML syntax' };
      }
      return { valid: false, message: 'Invalid YAML structure' };
    } catch (error) {
      return { valid: false, message: 'Syntax error detected' };
    }
  };

  const handleSaveYAML = (content) => {
    console.log('Saving YAML configuration:', content);
  };

  const handleRunDiagnostics = () => {
    console.log('Running system diagnostics...');
  };

  const handleSaveSecuritySettings = (settings) => {
    setSecuritySettings(settings);
  };

  const handleCreateBackup = () => {
    console.log('Creating new backup...');
  };

  const handleRestoreBackup = (backupId) => {
    console.log('Restoring backup:', backupId);
  };

  const handleExportBackup = (backupId) => {
    console.log('Exporting backup:', backupId);
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isCollapsed={sidebarCollapsed} onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <MobileTabBar />
      <main className={`transition-smooth ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-60'} pb-16 lg:pb-0`}>
        <div className="p-4 md:p-6 lg:p-8">
          <div className="mb-6 md:mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Icon name="Settings" size={20} color="var(--color-primary)" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground">
                  System Configuration
                </h1>
                <p className="text-sm md:text-base text-muted-foreground caption mt-1">
                  Manage platform settings, broker connections, and system parameters
                </p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex items-center space-x-2 overflow-x-auto scrollbar-custom pb-2">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg transition-smooth whitespace-nowrap flex-shrink-0 ${
                    activeTab === tab?.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon
                    name={tab?.icon}
                    size={18}
                    color={activeTab === tab?.id ? 'var(--color-primary-foreground)' : 'currentColor'}
                  />
                  <span className="text-sm font-medium">{tab?.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {activeTab === 'brokers' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                {brokers?.map((broker) => (
                  <BrokerConnectionCard
                    key={broker?.id}
                    broker={broker}
                    onTest={handleTestConnection}
                    onSave={handleSaveBroker}
                    onDisconnect={handleDisconnect}
                  />
                ))}
              </div>
            )}

            {activeTab === 'environment' && (
              <EnvironmentSwitcher
                currentEnvironment={currentEnvironment}
                onSwitch={handleEnvironmentSwitch}
              />
            )}

            {activeTab === 'strategy' && (
              <YAMLEditor
                title="Strategy Configuration"
                content={strategyConfig}
                onSave={handleSaveYAML}
                onValidate={handleValidateYAML}
              />
            )}

            {activeTab === 'system' && (
              <YAMLEditor
                title="System Configuration"
                content={systemConfig}
                onSave={handleSaveYAML}
                onValidate={handleValidateYAML}
              />
            )}

            {activeTab === 'health' && (
              <SystemHealthMonitor
                healthData={healthData}
                onRunDiagnostics={handleRunDiagnostics}
              />
            )}

            {activeTab === 'security' && (
              <SecuritySettings
                settings={securitySettings}
                onSave={handleSaveSecuritySettings}
              />
            )}

            {activeTab === 'backup' && (
              <BackupRestore
                backups={backups}
                onBackup={handleCreateBackup}
                onRestore={handleRestoreBackup}
                onExport={handleExportBackup}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SystemConfiguration;