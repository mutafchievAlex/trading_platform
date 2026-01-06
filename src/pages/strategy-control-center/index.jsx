import React, { useState } from 'react';
import Sidebar from '../../components/ui/Sidebar';
import MobileTabBar from '../../components/ui/MobileTabBar';
import Icon from '../../components/AppIcon';
import StrategyCard from './components/StrategyCard';
import LiveSignalsFeed from './components/LiveSignalsFeed';
import BulkControlPanel from './components/BulkControlPanel';
import StrategyPerformanceOverview from './components/StrategyPerformanceOverview';

const StrategyControlCenter = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [strategies, setStrategies] = useState([
    {
      id: 1,
      name: "EMA Trend Following",
      description: "Follows market trends using exponential moving averages with HTF bias filtering and pullback entries for optimal entry timing.",
      enabled: true,
      status: "active",
      metrics: {
        winRate: 68.5,
        totalTrades: 142,
        profitFactor: 2.34,
        maxDrawdown: 4.2
      },
      parameters: {
        emaFast: 20,
        emaSlow: 50,
        atrMultiplier: 2.5,
        rrRatio: 2.0,
        riskPerTrade: 0.5,
        maxTradesPerSession: 5,
        dailyDrawdownLimit: 3.0
      }
    },
    {
      id: 2,
      name: "Mean Reversion VWAP",
      description: "Exploits price deviations from VWAP with RSI divergence confirmation and liquidity sweep detection for high-probability reversals.",
      enabled: true,
      status: "active",
      metrics: {
        winRate: 72.3,
        totalTrades: 98,
        profitFactor: 2.67,
        maxDrawdown: 3.8
      },
      parameters: {
        emaFast: 15,
        emaSlow: 30,
        atrMultiplier: 2.0,
        rrRatio: 2.5,
        riskPerTrade: 0.75,
        maxTradesPerSession: 4,
        dailyDrawdownLimit: 2.5
      }
    },
    {
      id: 3,
      name: "Volatility Breakout",
      description: "Captures Asian range breakouts with ATR expansion monitoring and news filter integration for clean breakout trades.",
      enabled: false,
      status: "idle",
      metrics: {
        winRate: 64.2,
        totalTrades: 76,
        profitFactor: 2.12,
        maxDrawdown: 5.1
      },
      parameters: {
        emaFast: 25,
        emaSlow: 75,
        atrMultiplier: 3.0,
        rrRatio: 1.8,
        riskPerTrade: 0.5,
        maxTradesPerSession: 3,
        dailyDrawdownLimit: 4.0
      }
    },
    {
      id: 4,
      name: "Smart Money Concepts",
      description: "Identifies institutional order flow through market structure analysis, fair value gaps, and premium/discount zone marking.",
      enabled: true,
      status: "waiting",
      metrics: {
        winRate: 75.8,
        totalTrades: 54,
        profitFactor: 3.12,
        maxDrawdown: 2.9
      },
      parameters: {
        emaFast: 30,
        emaSlow: 100,
        atrMultiplier: 2.2,
        rrRatio: 3.0,
        riskPerTrade: 0.5,
        maxTradesPerSession: 2,
        dailyDrawdownLimit: 2.0
      }
    },
    {
      id: 5,
      name: "Break and Retest",
      description: "Trades key level breaks with confirmation retests using multi-timeframe structure analysis for high-conviction entries.",
      enabled: false,
      status: "idle",
      metrics: {
        winRate: 69.4,
        totalTrades: 87,
        profitFactor: 2.45,
        maxDrawdown: 4.5
      },
      parameters: {
        emaFast: 20,
        emaSlow: 60,
        atrMultiplier: 2.8,
        rrRatio: 2.2,
        riskPerTrade: 0.75,
        maxTradesPerSession: 4,
        dailyDrawdownLimit: 3.5
      }
    },
    {
      id: 6,
      name: "Session Momentum",
      description: "Captures momentum during high-volume trading sessions with session-based optimization and volatility measurement tools.",
      enabled: true,
      status: "active",
      metrics: {
        winRate: 66.7,
        totalTrades: 112,
        profitFactor: 2.28,
        maxDrawdown: 4.8
      },
      parameters: {
        emaFast: 18,
        emaSlow: 45,
        atrMultiplier: 2.4,
        rrRatio: 2.0,
        riskPerTrade: 0.5,
        maxTradesPerSession: 6,
        dailyDrawdownLimit: 3.0
      }
    }
  ]);

  const [signals, setSignals] = useState([
    {
      id: 1,
      strategyName: "EMA Trend Following",
      type: "entry",
      direction: "LONG",
      price: 2034.50,
      confidence: 85,
      timestamp: new Date(Date.now() - 300000),
      reasoning: "Strong bullish momentum with EMA 20 crossing above EMA 50. HTF bias confirms uptrend with clean pullback to support zone.",
      indicators: {
        "EMA 20": "2032.15",
        "EMA 50": "2028.40",
        "ATR": "8.45",
        "RSI": "62.3"
      }
    },
    {
      id: 2,
      strategyName: "Mean Reversion VWAP",
      type: "exit",
      direction: "SHORT",
      price: 2036.80,
      confidence: 78,
      timestamp: new Date(Date.now() - 900000),
      reasoning: "Price reached target zone with RSI showing bullish divergence. VWAP reversion complete with profit target achieved.",
      indicators: {
        "VWAP": "2037.25",
        "RSI": "45.8",
        "Volume": "High"
      }
    },
    {
      id: 3,
      strategyName: "Smart Money Concepts",
      type: "update",
      direction: "LONG",
      price: 2035.20,
      confidence: 92,
      timestamp: new Date(Date.now() - 1800000),
      reasoning: "Fair value gap identified at premium zone. Market structure showing higher highs with institutional buying pressure.",
      indicators: {
        "FVG": "2033.50-2035.80",
        "Structure": "Bullish",
        "Liquidity": "High"
      }
    },
    {
      id: 4,
      strategyName: "Session Momentum",
      type: "entry",
      direction: "LONG",
      price: 2033.90,
      confidence: 81,
      timestamp: new Date(Date.now() - 3600000),
      reasoning: "London session opening with strong momentum. Volume expansion confirms breakout above Asian range high.",
      indicators: {
        "Session": "London",
        "Volume": "Expanding",
        "Range": "Broken"
      }
    },
    {
      id: 5,
      strategyName: "EMA Trend Following",
      type: "exit",
      direction: "LONG",
      price: 2038.40,
      confidence: 88,
      timestamp: new Date(Date.now() - 5400000),
      reasoning: "Trailing stop triggered at 2:1 risk-reward ratio. Trend showing signs of exhaustion with decreasing momentum.",
      indicators: {
        "R:R": "2.1:1",
        "Profit": "+$385",
        "Duration": "2h 15m"
      }
    }
  ]);

  const handleToggleStrategy = (strategyId) => {
    setStrategies(prev => prev?.map(strategy => 
      strategy?.id === strategyId 
        ? { ...strategy, enabled: !strategy?.enabled, status: !strategy?.enabled ? 'active' : 'idle' }
        : strategy
    ));
  };

  const handleUpdateParameters = (strategyId, newParameters) => {
    setStrategies(prev => prev?.map(strategy =>
      strategy?.id === strategyId
        ? { ...strategy, parameters: newParameters }
        : strategy
    ));
  };

  const handleViewDetails = (strategyId) => {
    console.log('View details for strategy:', strategyId);
  };

  const handleDisableAll = () => {
    setStrategies(prev => prev?.map(strategy => ({
      ...strategy,
      enabled: false,
      status: 'idle'
    })));
  };

  const handleEnableSelected = () => {
    console.log('Enable selected strategies');
  };

  const handleScheduleSession = (session) => {
    console.log('Schedule session:', session);
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isCollapsed={sidebarCollapsed} onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <MobileTabBar />
      <main className={`transition-smooth pb-20 lg:pb-8 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-60'}`}>
        <div className="p-4 md:p-6 lg:p-8">
          <div className="mb-6 md:mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Icon name="Cpu" size={24} color="var(--color-primary)" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground">
                  Strategy Control Center
                </h1>
                <p className="text-sm md:text-base text-muted-foreground mt-1">
                  Manage automated trading strategies with real-time parameter adjustment
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6">
            <div className="lg:col-span-2">
              <StrategyPerformanceOverview strategies={strategies} />
            </div>
            <div>
              <BulkControlPanel
                strategies={strategies}
                onDisableAll={handleDisableAll}
                onEnableSelected={handleEnableSelected}
                onScheduleSession={handleScheduleSession}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="lg:col-span-2 space-y-4 md:space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">
                  Active Strategies
                </h2>
                <span className="text-sm text-muted-foreground caption">
                  {strategies?.length} total
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 md:gap-6">
                {strategies?.map(strategy => (
                  <StrategyCard
                    key={strategy?.id}
                    strategy={strategy}
                    onToggle={handleToggleStrategy}
                    onUpdateParameters={handleUpdateParameters}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            </div>

            <div className="lg:sticky lg:top-8 h-fit">
              <LiveSignalsFeed signals={signals} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StrategyControlCenter;