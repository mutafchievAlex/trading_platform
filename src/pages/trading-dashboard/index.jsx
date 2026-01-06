import React from 'react';
import Sidebar from '../../components/ui/Sidebar';
import MobileTabBar from '../../components/ui/MobileTabBar';
import PriceChart from './components/PriceChart';
import AccountSummary from './components/AccountSummary';
import ActivePositions from './components/ActivePositions';
import SystemStatus from './components/SystemStatus';
import TradingSessionTimer from './components/TradingSessionTimer';
import QuickActions from './components/QuickActions';

const TradingDashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <MobileTabBar />
      
      <div className="lg:ml-60 pb-16 lg:pb-0">
        <div className="p-4 md:p-6 lg:p-8">
          <div className="mb-6 md:mb-8">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
              Trading Dashboard
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Real-time market monitoring and account overview
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
            <div className="lg:col-span-8 space-y-4 md:space-y-6">
              <div className="h-[400px] md:h-[500px] lg:h-[600px]">
                <PriceChart />
              </div>
              
              <QuickActions />
              
              <ActivePositions />
            </div>

            <div className="lg:col-span-4 space-y-4 md:space-y-6">
              <AccountSummary />
              
              <TradingSessionTimer />
              
              <SystemStatus />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TradingDashboard;