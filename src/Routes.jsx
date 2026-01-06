import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import RiskManagementHub from './pages/risk-management-hub';
import LiveTradingInterface from './pages/live-trading-interface';
import SystemConfiguration from './pages/system-configuration';
import TradeJournal from './pages/trade-journal';
import PerformanceAnalytics from './pages/performance-analytics';
import StrategyControlCenter from './pages/strategy-control-center';
import TradingDashboard from './pages/trading-dashboard';
import BacktestingLaboratory from './pages/backtesting-laboratory';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<TradingDashboard />} />
        <Route path="/risk-management-hub" element={<RiskManagementHub />} />
        <Route path="/live-trading-interface" element={<LiveTradingInterface />} />
        <Route path="/system-configuration" element={<SystemConfiguration />} />
        <Route path="/trade-journal" element={<TradeJournal />} />
        <Route path="/performance-analytics" element={<PerformanceAnalytics />} />
        <Route path="/strategy-control-center" element={<StrategyControlCenter />} />
        <Route path="/trading-dashboard" element={<TradingDashboard />} />
        <Route path="/backtesting-laboratory" element={<BacktestingLaboratory />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
