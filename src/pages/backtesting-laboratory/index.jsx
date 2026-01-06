import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/ui/Sidebar';
import MobileTabBar from '../../components/ui/MobileTabBar';
import StrategySelector from './components/StrategySelector';
import ParameterConfiguration from './components/ParameterConfiguration';
import DataRangeSelector from './components/DataRangeSelector';
import AdvancedSettings from './components/AdvancedSettings';
import ExecutionPanel from './components/ExecutionPanel';
import ResultsPreview from './components/ResultsPreview';
import EquityCurveChart from './components/EquityCurveChart';
import ActionButtons from './components/ActionButtons';
import Icon from '../../components/AppIcon';

const BacktestingLaboratory = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedStrategy, setSelectedStrategy] = useState('');
  const [parameters, setParameters] = useState({
    emaFast: '20',
    emaSlow: '50',
    atrMultiplier: '2.0',
    rrRatio: '2.0',
    rsiPeriod: '14',
    rsiOverbought: '70'
  });
  const [dateRange, setDateRange] = useState({
    startDate: '2024-01-01',
    endDate: '2025-12-31'
  });
  const [timeframe, setTimeframe] = useState('5m');
  const [advancedSettings, setAdvancedSettings] = useState({
    initialCapital: '10000',
    commission: '7.00',
    slippage: '2',
    spread: '3',
    walkForward: false,
    monteCarlo: false,
    sessionFilter: true,
    newsFilter: true
  });
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [errors, setErrors] = useState({});

  const strategies = [
    { 
      value: 'trend-following', 
      label: 'Trend Following (EMA Crossover)', 
      description: 'Uses EMA 20/50/200 crossovers with HTF bias filtering and pullback entries for trend identification and trade execution'
    },
    { 
      value: 'mean-reversion', 
      label: 'Mean Reversion (VWAP + RSI)', 
      description: 'Identifies overbought/oversold conditions using VWAP deviation and RSI divergence with liquidity sweep detection'
    },
    { 
      value: 'breakout', 
      label: 'Volatility Breakout (Asian Range)', 
      description: 'Trades Asian session range breakouts with ATR expansion monitoring and news filter integration'
    },
    { 
      value: 'smc', 
      label: 'Smart Money Concepts (SMC)', 
      description: 'Analyzes market structure (HH/HL, LH/LL), Fair Value Gaps, liquidity grabs, and premium/discount zones'
    }
  ];

  const mockResults = {
    totalTrades: 247,
    winRate: 58.3,
    netProfit: 12450,
    maxDrawdown: 18.5,
    sharpeRatio: 1.85,
    profitFactor: 2.15
  };

  const mockEquityData = [
    { date: '01/24', equity: 10000 },
    { date: '02/24', equity: 10850 },
    { date: '03/24', equity: 11200 },
    { date: '04/24', equity: 10900 },
    { date: '05/24', equity: 11600 },
    { date: '06/24', equity: 12100 },
    { date: '07/24', equity: 11800 },
    { date: '08/24', equity: 12450 },
    { date: '09/24', equity: 13200 },
    { date: '10/24', equity: 12900 },
    { date: '11/24', equity: 13800 },
    { date: '12/24', equity: 14250 }
  ];

  useEffect(() => {
    if (isRunning && progress < 100) {
      const timer = setTimeout(() => {
        setProgress(prev => Math.min(prev + 2, 100));
      }, 100);
      return () => clearTimeout(timer);
    } else if (progress === 100) {
      setIsRunning(false);
      setShowResults(true);
    }
  }, [isRunning, progress]);

  const handleStrategyChange = (value) => {
    setSelectedStrategy(value);
    setErrors({});
  };

  const handleParameterChange = (key, value) => {
    setParameters(prev => ({ ...prev, [key]: value }));
    if (errors?.[key]) {
      setErrors(prev => ({ ...prev, [key]: '' }));
    }
  };

  const handleDateRangeChange = (key, value) => {
    setDateRange(prev => ({ ...prev, [key]: value }));
    if (errors?.[key]) {
      setErrors(prev => ({ ...prev, [key]: '' }));
    }
  };

  const handleSettingChange = (key, value) => {
    setAdvancedSettings(prev => ({ ...prev, [key]: value }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!selectedStrategy) {
      newErrors.strategy = 'Please select a strategy';
    }
    
    if (!dateRange?.startDate) {
      newErrors.startDate = 'Start date is required';
    }
    
    if (!dateRange?.endDate) {
      newErrors.endDate = 'End date is required';
    }
    
    if (dateRange?.startDate && dateRange?.endDate && dateRange?.startDate >= dateRange?.endDate) {
      newErrors.endDate = 'End date must be after start date';
    }

    if (!parameters?.emaFast || parseInt(parameters?.emaFast) < 5) {
      newErrors.emaFast = 'EMA Fast must be at least 5';
    }

    if (!parameters?.emaSlow || parseInt(parameters?.emaSlow) < 20) {
      newErrors.emaSlow = 'EMA Slow must be at least 20';
    }

    if (parseInt(parameters?.emaFast) >= parseInt(parameters?.emaSlow)) {
      newErrors.emaSlow = 'EMA Slow must be greater than EMA Fast';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleStartBacktest = () => {
    if (validateForm()) {
      setIsRunning(true);
      setProgress(0);
      setShowResults(false);
    }
  };

  const handlePauseBacktest = () => {
    setIsRunning(false);
  };

  const handleStopBacktest = () => {
    setIsRunning(false);
    setProgress(0);
    setShowResults(false);
  };

  const handleViewDetails = () => {
    window.location.href = '/performance-analytics';
  };

  const handleExport = () => {
    const exportData = {
      strategy: selectedStrategy,
      parameters,
      dateRange,
      timeframe,
      results: mockResults,
      equityData: mockEquityData,
      exportDate: new Date()?.toISOString()
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `backtest-results-${Date.now()}.json`;
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setSelectedStrategy('');
    setParameters({
      emaFast: '20',
      emaSlow: '50',
      atrMultiplier: '2.0',
      rrRatio: '2.0',
      rsiPeriod: '14',
      rsiOverbought: '70'
    });
    setDateRange({
      startDate: '2024-01-01',
      endDate: '2025-12-31'
    });
    setTimeframe('5m');
    setProgress(0);
    setShowResults(false);
    setErrors({});
  };

  const canStartBacktest = selectedStrategy && dateRange?.startDate && dateRange?.endDate && !isRunning;

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isCollapsed={sidebarCollapsed} onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <MobileTabBar />

      <main className={`lg:ml-60 ${sidebarCollapsed ? 'lg:ml-20' : ''} transition-smooth pb-20 lg:pb-0`}>
        <div className="p-4 md:p-6 lg:p-8">
          <div className="mb-6 md:mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Icon name="FlaskConical" size={24} color="var(--color-primary)" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground">
                  Backtesting Laboratory
                </h1>
                <p className="text-sm md:text-base text-muted-foreground caption">
                  Test and validate trading strategies with historical data
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
            <StrategySelector
              selectedStrategy={selectedStrategy}
              onStrategyChange={handleStrategyChange}
              strategies={strategies}
            />

            <ExecutionPanel
              isRunning={isRunning}
              progress={progress}
              onStart={handleStartBacktest}
              onPause={handlePauseBacktest}
              onStop={handleStopBacktest}
              canStart={canStartBacktest}
              estimatedTime="~45 seconds"
            />
          </div>

          {selectedStrategy && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
                <ParameterConfiguration
                  parameters={parameters}
                  onParameterChange={handleParameterChange}
                  errors={errors}
                />

                <DataRangeSelector
                  dateRange={dateRange}
                  onDateRangeChange={handleDateRangeChange}
                  timeframe={timeframe}
                  onTimeframeChange={setTimeframe}
                  errors={errors}
                />
              </div>

              <div className="mb-4 md:mb-6">
                <AdvancedSettings
                  settings={advancedSettings}
                  onSettingChange={handleSettingChange}
                />
              </div>
            </>
          )}

          {showResults && (
            <>
              <div className="mb-4 md:mb-6">
                <ResultsPreview results={mockResults} isVisible={showResults} />
              </div>

              <div className="mb-4 md:mb-6">
                <EquityCurveChart data={mockEquityData} isVisible={showResults} />
              </div>

              <ActionButtons
                onViewDetails={handleViewDetails}
                onExport={handleExport}
                onReset={handleReset}
                hasResults={showResults}
              />
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default BacktestingLaboratory;