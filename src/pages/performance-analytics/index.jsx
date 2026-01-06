import React, { useState } from 'react';
import Sidebar from '../../components/ui/Sidebar';
import MobileTabBar from '../../components/ui/MobileTabBar';
import EquityCurveChart from './components/EquityCurveChart';
import MetricsCard from './components/MetricsCard';
import DetailedMetricsTable from './components/DetailedMetricsTable';
import StrategyComparisonPanel from './components/StrategyComparisonPanel';
import AdvancedAnalytics from './components/AdvancedAnalytics';
import ExportPanel from './components/ExportPanel';
import Icon from '../../components/AppIcon';

const PerformanceAnalytics = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('all');

  const equityData = [
    { date: '2025-01', equity: 10000, drawdown: 0 },
    { date: '2025-02', equity: 10450, drawdown: 0 },
    { date: '2025-03', equity: 10280, drawdown: -1.63 },
    { date: '2025-04', equity: 10890, drawdown: 0 },
    { date: '2025-05', equity: 10650, drawdown: -2.20 },
    { date: '2025-06', equity: 11200, drawdown: 0 },
    { date: '2025-07', equity: 11580, drawdown: 0 },
    { date: '2025-08', equity: 11320, drawdown: -2.25 },
    { date: '2025-09', equity: 11890, drawdown: 0 },
    { date: '2025-10', equity: 12150, drawdown: 0 },
    { date: '2025-11', equity: 11980, drawdown: -1.40 },
    { date: '2025-12', equity: 12450, drawdown: 0 },
    { date: '2026-01', equity: 12780, drawdown: 0 }
  ];

  const trades = [
    { id: 1, date: '2026-01-05', pair: 'XAUUSD', strategy: 'Trend Following', type: 'Long', pnl: 245.50, rr: 2.5, duration: '4h 23m' },
    { id: 2, date: '2026-01-04', pair: 'XAUUSD', strategy: 'Mean Reversion', type: 'Short', pnl: -98.20, rr: 1.8, duration: '2h 15m' },
    { id: 3, date: '2026-01-04', pair: 'XAUUSD', strategy: 'Breakout', type: 'Long', pnl: 312.80, rr: 3.2, duration: '6h 45m' },
    { id: 4, date: '2026-01-03', pair: 'XAUUSD', strategy: 'Trend Following', type: 'Long', pnl: 189.40, rr: 2.1, duration: '3h 52m' },
    { id: 5, date: '2026-01-03', pair: 'XAUUSD', strategy: 'SMC', type: 'Short', pnl: 156.70, rr: 2.8, duration: '5h 18m' },
    { id: 6, date: '2026-01-02', pair: 'XAUUSD', strategy: 'Mean Reversion', type: 'Long', pnl: -75.30, rr: 1.5, duration: '1h 42m' },
    { id: 7, date: '2026-01-02', pair: 'XAUUSD', strategy: 'Breakout', type: 'Long', pnl: 278.90, rr: 2.9, duration: '4h 56m' },
    { id: 8, date: '2025-12-31', pair: 'XAUUSD', strategy: 'Trend Following', type: 'Short', pnl: 198.60, rr: 2.3, duration: '3h 28m' },
    { id: 9, date: '2025-12-30', pair: 'XAUUSD', strategy: 'SMC', type: 'Long', pnl: 334.20, rr: 3.5, duration: '7h 12m' },
    { id: 10, date: '2025-12-30', pair: 'XAUUSD', strategy: 'Mean Reversion', type: 'Short', pnl: -112.40, rr: 1.6, duration: '2h 34m' },
    { id: 11, date: '2025-12-29', pair: 'XAUUSD', strategy: 'Breakout', type: 'Long', pnl: 267.50, rr: 2.7, duration: '5h 08m' },
    { id: 12, date: '2025-12-28', pair: 'XAUUSD', strategy: 'Trend Following', type: 'Long', pnl: 223.80, rr: 2.4, duration: '4h 15m' }
  ];

  const strategies = [
    {
      name: 'Trend Following',
      winRate: 68.5,
      profitFactor: 2.34,
      sharpeRatio: 1.87,
      maxDrawdown: -8.2,
      totalTrades: 145,
      avgWin: 234.50,
      avgLoss: 98.30,
      expectancy: 156.20,
      consistency: 82
    },
    {
      name: 'Mean Reversion',
      winRate: 62.3,
      profitFactor: 1.98,
      sharpeRatio: 1.52,
      maxDrawdown: -11.5,
      totalTrades: 178,
      avgWin: 189.40,
      avgLoss: 112.60,
      expectancy: 98.70,
      consistency: 75
    },
    {
      name: 'Breakout',
      winRate: 71.2,
      profitFactor: 2.67,
      sharpeRatio: 2.14,
      maxDrawdown: -6.8,
      totalTrades: 98,
      avgWin: 278.90,
      avgLoss: 87.20,
      expectancy: 189.30,
      consistency: 88
    },
    {
      name: 'SMC',
      winRate: 65.8,
      profitFactor: 2.12,
      sharpeRatio: 1.73,
      maxDrawdown: -9.4,
      totalTrades: 132,
      avgWin: 245.60,
      avgLoss: 105.40,
      expectancy: 134.80,
      consistency: 79
    }
  ];

  const monteCarloData = {
    simulationsRun: 10000,
    confidenceLevel: 95,
    profitableOutcomes: 78.5,
    bestCase: 18450.75,
    worstCase: 8234.20,
    median: 12780.50,
    stdDeviation: 1456.30,
    initialBalance: 10000,
    results: Array.from({ length: 100 }, (_, i) => ({
      simulation: i + 1,
      finalEquity: 10000 + Math.random() * 8000 - 2000,
      maxDD: Math.random() * 15
    }))
  };

  const walkForwardData = {
    periods: 6,
    windowSize: 90,
    passedPeriods: 5,
    avgEfficiency: 87.3,
    consistencyScore: 8.5,
    robustness: 'High',
    results: [
      { dateRange: 'Jan-Mar 2025', inSample: 68.5, outSample: 64.2, efficiency: 93.7, passed: true },
      { dateRange: 'Apr-Jun 2025', inSample: 71.2, outSample: 68.9, efficiency: 96.8, passed: true },
      { dateRange: 'Jul-Sep 2025', inSample: 65.8, outSample: 62.1, efficiency: 94.4, passed: true },
      { dateRange: 'Oct-Dec 2025', inSample: 69.4, outSample: 58.7, efficiency: 84.6, passed: false },
      { dateRange: 'Jan-Mar 2026', inSample: 72.6, outSample: 70.3, efficiency: 96.8, passed: true },
      { dateRange: 'Apr-Jun 2026', inSample: 67.9, outSample: 65.4, efficiency: 96.3, passed: true }
    ]
  };

  const rollingMetrics = {
    thirtyDay: [
      { label: 'Win Rate', value: '69.2%', trend: 'up' },
      { label: 'Profit Factor', value: '2.45', trend: 'up' },
      { label: 'Sharpe Ratio', value: '1.92', trend: 'neutral' },
      { label: 'Max Drawdown', value: '-5.8%', trend: 'up' },
      { label: 'Avg Trade', value: '$167.30', trend: 'up' }
    ],
    ninetyDay: [
      { label: 'Win Rate', value: '67.8%', trend: 'up' },
      { label: 'Profit Factor', value: '2.28', trend: 'neutral' },
      { label: 'Sharpe Ratio', value: '1.84', trend: 'up' },
      { label: 'Max Drawdown', value: '-8.2%', trend: 'neutral' },
      { label: 'Avg Trade', value: '$154.60', trend: 'up' }
    ]
  };

  const handleExport = (exportConfig) => {
    console.log('Exporting with config:', exportConfig);
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isCollapsed={sidebarCollapsed} onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <MobileTabBar />

      <main className={`transition-smooth pb-20 lg:pb-8 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-60'}`}>
        <div className="p-4 md:p-6 lg:p-8">
          <div className="mb-6 md:mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">
                  Performance Analytics
                </h1>
                <p className="text-base md:text-lg text-muted-foreground">
                  Comprehensive trading performance analysis and metrics
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button className="h-12 px-6 rounded-lg border border-border bg-card text-foreground font-medium transition-smooth hover:bg-muted flex items-center gap-2">
                  <Icon name="RefreshCw" size={18} color="var(--color-foreground)" />
                  <span className="hidden sm:inline">Refresh Data</span>
                </button>
                <button className="h-12 px-6 rounded-lg bg-primary text-primary-foreground font-medium transition-smooth hover:bg-primary/90 flex items-center gap-2">
                  <Icon name="Share2" size={18} color="currentColor" />
                  <span className="hidden sm:inline">Share Report</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
            <MetricsCard
              title="Win Rate"
              value="68.5%"
              subtitle="Based on 553 trades"
              trend="up"
              trendValue="+3.2%"
              icon="Target"
              iconColor="var(--color-success)"
              valueColor="text-success"
            />
            <MetricsCard
              title="Profit Factor"
              value="2.34"
              subtitle="Risk-adjusted returns"
              trend="up"
              trendValue="+0.18"
              icon="TrendingUp"
              iconColor="var(--color-primary)"
              valueColor="text-primary"
            />
            <MetricsCard
              title="Max Drawdown"
              value="-8.2%"
              subtitle="Peak to trough decline"
              trend="up"
              trendValue="-1.3%"
              icon="TrendingDown"
              iconColor="var(--color-error)"
              valueColor="text-error"
            />
            <MetricsCard
              title="Sharpe Ratio"
              value="1.87"
              subtitle="Risk-adjusted performance"
              trend="up"
              trendValue="+0.12"
              icon="Activity"
              iconColor="var(--color-accent)"
              valueColor="text-accent"
            />
          </div>

          <div className="mb-6 md:mb-8">
            <EquityCurveChart
              data={equityData}
              drawdownData={equityData}
              selectedPeriod={selectedPeriod}
              onPeriodChange={setSelectedPeriod}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
            <div className="lg:col-span-2">
              <DetailedMetricsTable trades={trades} />
            </div>
            <div>
              <ExportPanel onExport={handleExport} />
            </div>
          </div>

          <div className="mb-6 md:mb-8">
            <StrategyComparisonPanel strategies={strategies} />
          </div>

          <div>
            <AdvancedAnalytics
              monteCarloData={monteCarloData}
              walkForwardData={walkForwardData}
              rollingMetrics={rollingMetrics}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default PerformanceAnalytics;