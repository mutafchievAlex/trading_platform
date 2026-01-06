import React, { useState } from 'react';
import Sidebar from '../../components/ui/Sidebar';
import MobileTabBar from '../../components/ui/MobileTabBar';
import Icon from '../../components/AppIcon';
import RiskOverviewCard from './components/RiskOverviewCard';
import RiskConfigurationPanel from './components/RiskConfigurationPanel';
import KillSwitchPanel from './components/KillSwitchPanel';
import RiskMetricsPanel from './components/RiskMetricsPanel';
import RiskAlertsFeed from './components/RiskAlertsFeed';
import AdvancedRiskControls from './components/AdvancedRiskControls';

const RiskManagementHub = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleSaveConfiguration = (config) => {
    console.log('Risk configuration saved:', config);
  };

  const handleKillSwitchActivate = () => {
    console.log('Kill switch activated - emergency stop initiated');
  };

  const riskOverviewData = [
    {
      title: 'Daily Drawdown',
      value: '1.8%',
      limit: '2.0%',
      percentage: 90,
      status: 'warning',
      icon: 'TrendingDown',
      trend: 'up'
    },
    {
      title: 'Open Positions',
      value: '3',
      limit: '3',
      percentage: 100,
      status: 'critical',
      icon: 'Layers',
      trend: 'up'
    },
    {
      title: 'Trades Today',
      value: '12',
      limit: '15',
      percentage: 80,
      status: 'normal',
      icon: 'Activity',
      trend: 'up'
    },
    {
      title: 'Risk Exposure',
      value: '1.5%',
      limit: '3.0%',
      percentage: 50,
      status: 'normal',
      icon: 'Shield',
      trend: 'down'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isCollapsed={sidebarCollapsed} onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <MobileTabBar />
      <main className={`lg:ml-60 ${sidebarCollapsed ? 'lg:ml-20' : ''} transition-smooth pb-20 lg:pb-8`}>
        <div className="p-4 md:p-6 lg:p-8">
          <div className="mb-6 md:mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon name="Shield" size={24} color="var(--color-primary)" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground">
                  Risk Management Hub
                </h1>
                <p className="text-sm md:text-base text-muted-foreground caption">
                  Monitor and control trading risk exposure
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
            {riskOverviewData?.map((data, index) => (
              <RiskOverviewCard key={index} {...data} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
            <div className="lg:col-span-1">
              <RiskConfigurationPanel onSave={handleSaveConfiguration} />
            </div>

            <div className="lg:col-span-2 space-y-4 md:space-y-6">
              <KillSwitchPanel onActivate={handleKillSwitchActivate} />
              <RiskAlertsFeed />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="lg:col-span-2">
              <RiskMetricsPanel />
            </div>

            <div className="lg:col-span-1">
              <AdvancedRiskControls />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RiskManagementHub;