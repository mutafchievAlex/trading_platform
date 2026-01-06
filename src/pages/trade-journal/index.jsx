import React, { useState, useMemo } from 'react';
import Sidebar from '../../components/ui/Sidebar';
import MobileTabBar from '../../components/ui/MobileTabBar';

import Button from '../../components/ui/Button';
import TradeFilters from './components/TradeFilters';
import TradeTable from './components/TradeTable';
import TradeCards from './components/TradeCards';
import TradeSummary from './components/TradeSummary';
import ExportModal from './components/ExportModal';

const TradeJournal = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [filters, setFilters] = useState({
    dateFrom: '',
    dateTo: '',
    strategy: 'all',
    outcome: 'all',
    profitLoss: 'all',
    symbol: 'all',
    direction: 'all'
  });
  const [sortConfig, setSortConfig] = useState({
    field: 'entryTime',
    direction: 'desc'
  });

  const mockTrades = [
    {
      id: 1,
      entryTime: '2026-01-05T08:15:00',
      exitTime: '2026-01-05T10:45:00',
      symbol: 'XAUUSD',
      direction: 'LONG',
      size: '0.5',
      entryPrice: 2045.50,
      exitPrice: 2052.30,
      pnl: 340.00,
      pnlPercentage: 1.65,
      strategy: 'Trend Following',
      entryReason: 'EMA 20/50 bullish crossover with HTF bias confirmation',
      exitReason: 'Target reached at 1:2.5 RR',
      duration: '2h 30m',
      riskReward: '1:2.5',
      maxFavorable: 385.00,
      maxAdverse: -45.00,
      slippage: 2.50,
      spread: 3.00,
      commission: 5.00,
      indicators: {
        ema20: 2043.20,
        ema50: 2041.80,
        rsi: 62,
        atr: 8.50
      },
      tags: ['High Confidence', 'Asia Session'],
      note: 'Clean setup with strong momentum. Entry was slightly early but price quickly moved in favor.'
    },
    {
      id: 2,
      entryTime: '2026-01-05T13:20:00',
      exitTime: '2026-01-05T14:05:00',
      symbol: 'XAUUSD',
      direction: 'SHORT',
      size: '0.3',
      entryPrice: 2055.80,
      exitPrice: 2058.20,
      pnl: -72.00,
      pnlPercentage: -0.35,
      strategy: 'Mean Reversion',
      entryReason: 'RSI divergence at VWAP resistance',
      exitReason: 'Stop loss hit',
      duration: '45m',
      riskReward: '1:2.0',
      maxFavorable: 15.00,
      maxAdverse: -72.00,
      slippage: 1.50,
      spread: 2.50,
      commission: 3.00,
      indicators: {
        ema20: 2053.40,
        ema50: 2051.90,
        rsi: 72,
        atr: 9.20
      },
      tags: ['London Session'],
      note: 'Price continued higher despite divergence. Should have waited for confirmation.'
    },
    {
      id: 3,
      entryTime: '2026-01-04T15:30:00',
      exitTime: '2026-01-04T18:15:00',
      symbol: 'XAUUSD',
      direction: 'LONG',
      size: '0.4',
      entryPrice: 2038.90,
      exitPrice: 2046.70,
      pnl: 312.00,
      pnlPercentage: 1.53,
      strategy: 'Volatility Breakout',
      entryReason: 'Asian range breakout with ATR expansion',
      exitReason: 'Partial profit at 1:2 RR, trailing stop on remainder',
      duration: '2h 45m',
      riskReward: '1:2.2',
      maxFavorable: 340.00,
      maxAdverse: -28.00,
      slippage: 2.00,
      spread: 2.80,
      commission: 4.00,
      indicators: {
        ema20: 2037.60,
        ema50: 2036.20,
        rsi: 58,
        atr: 7.80
      },
      tags: ['NY Session', 'High Volume'],
      note: 'Perfect breakout setup. ATR expansion confirmed momentum.'
    },
    {
      id: 4,
      entryTime: '2026-01-04T09:45:00',
      exitTime: '2026-01-04T11:20:00',
      symbol: 'XAUUSD',
      direction: 'SHORT',
      size: '0.6',
      entryPrice: 2042.30,
      exitPrice: 2035.50,
      pnl: 408.00,
      pnlPercentage: 1.99,
      strategy: 'Smart Money Concepts',
      entryReason: 'Liquidity sweep above previous high, FVG entry',
      exitReason: 'Target at discount zone',
      duration: '1h 35m',
      riskReward: '1:3.0',
      maxFavorable: 420.00,
      maxAdverse: -18.00,
      slippage: 1.80,
      spread: 3.20,
      commission: 6.00,
      indicators: {
        ema20: 2043.80,
        ema50: 2045.10,
        rsi: 68,
        atr: 8.90
      },
      tags: ['High Confidence', 'SMC Setup'],
      note: 'Textbook SMC setup. Liquidity grab followed by immediate reversal.'
    },
    {
      id: 5,
      entryTime: '2026-01-03T14:10:00',
      exitTime: '2026-01-03T16:30:00',
      symbol: 'XAUUSD',
      direction: 'LONG',
      size: '0.5',
      entryPrice: 2031.20,
      exitPrice: 2031.50,
      pnl: 15.00,
      pnlPercentage: 0.07,
      strategy: 'Trend Following',
      entryReason: 'Pullback to EMA 50 in uptrend',
      exitReason: 'Manual exit due to choppy price action',
      duration: '2h 20m',
      riskReward: '1:0.2',
      maxFavorable: 85.00,
      maxAdverse: -62.00,
      slippage: 2.20,
      spread: 2.90,
      commission: 5.00,
      indicators: {
        ema20: 2032.40,
        ema50: 2031.00,
        rsi: 52,
        atr: 7.60
      },
      tags: ['Low Confidence'],
      note: 'Price action was choppy. Should have exited earlier when momentum stalled.'
    },
    {
      id: 6,
      entryTime: '2026-01-03T10:25:00',
      exitTime: '2026-01-03T12:50:00',
      symbol: 'XAUUSD',
      direction: 'SHORT',
      size: '0.4',
      entryPrice: 2048.60,
      exitPrice: 2041.90,
      pnl: 268.00,
      pnlPercentage: 1.31,
      strategy: 'Mean Reversion',
      entryReason: 'Overbought RSI with VWAP rejection',
      exitReason: 'Target at VWAP support',
      duration: '2h 25m',
      riskReward: '1:2.1',
      maxFavorable: 280.00,
      maxAdverse: -35.00,
      slippage: 1.90,
      spread: 2.70,
      commission: 4.00,
      indicators: {
        ema20: 2046.30,
        ema50: 2044.80,
        rsi: 76,
        atr: 8.30
      },
      tags: ['London Session'],
      note: 'Good mean reversion setup. RSI divergence confirmed the reversal.'
    }
  ];

  const [trades, setTrades] = useState(mockTrades);

  const filteredTrades = useMemo(() => {
    return trades?.filter((trade) => {
      if (filters?.dateFrom && new Date(trade.entryTime) < new Date(filters.dateFrom)) return false;
      if (filters?.dateTo && new Date(trade.entryTime) > new Date(filters.dateTo)) return false;
      if (filters?.strategy !== 'all' && trade?.strategy !== filters?.strategy) return false;
      if (filters?.symbol !== 'all' && trade?.symbol !== filters?.symbol) return false;
      if (filters?.direction !== 'all' && trade?.direction !== filters?.direction) return false;

      if (filters?.outcome !== 'all') {
        if (filters?.outcome === 'win' && trade?.pnl <= 0) return false;
        if (filters?.outcome === 'loss' && trade?.pnl >= 0) return false;
        if (filters?.outcome === 'breakeven' && trade?.pnl !== 0) return false;
      }

      if (filters?.profitLoss !== 'all') {
        const pnl = Math.abs(trade?.pnl);
        if (filters?.profitLoss === 'profit-high' && (trade?.pnl <= 500 || trade?.pnl < 0))
          return false;
        if (
          filters?.profitLoss === 'profit-medium' &&
          (trade?.pnl < 100 || trade?.pnl > 500 || trade?.pnl < 0)
        )
          return false;
        if (filters?.profitLoss === 'profit-low' && (trade?.pnl >= 100 || trade?.pnl < 0))
          return false;
        if (filters?.profitLoss === 'loss-low' && (pnl >= 100 || trade?.pnl >= 0)) return false;
        if (filters?.profitLoss === 'loss-medium' && (pnl < 100 || pnl > 500 || trade?.pnl >= 0))
          return false;
        if (filters?.profitLoss === 'loss-high' && (pnl <= 500 || trade?.pnl >= 0)) return false;
      }

      return true;
    });
  }, [trades, filters]);

  const sortedTrades = useMemo(() => {
    const sorted = [...filteredTrades];
    sorted?.sort((a, b) => {
      let aValue = a?.[sortConfig?.field];
      let bValue = b?.[sortConfig?.field];

      if (sortConfig?.field === 'entryTime' || sortConfig?.field === 'exitTime') {
        aValue = new Date(aValue)?.getTime();
        bValue = new Date(bValue)?.getTime();
      }

      if (typeof aValue === 'string') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }

      if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [filteredTrades, sortConfig]);

  const summary = useMemo(() => {
    const totalPnL = filteredTrades?.reduce((sum, trade) => sum + trade?.pnl, 0);
    const winningTrades = filteredTrades?.filter((trade) => trade?.pnl > 0)?.length;
    const totalTrades = filteredTrades?.length;
    const winRate = totalTrades > 0 ? (winningTrades / totalTrades) * 100 : 0;

    const totalDurationMinutes = filteredTrades?.reduce((sum, trade) => {
      const [hours, minutes] = trade?.duration?.split('h ');
      const h = parseInt(hours) || 0;
      const m = parseInt(minutes) || 0;
      return sum + h * 60 + m;
    }, 0);
    const avgDurationMinutes = totalTrades > 0 ? totalDurationMinutes / totalTrades : 0;
    const avgDurationHours = Math.floor(avgDurationMinutes / 60);
    const avgDurationMins = Math.round(avgDurationMinutes % 60);
    const avgDuration = `${avgDurationHours}h ${avgDurationMins}m`;

    const totalRR = filteredTrades?.reduce((sum, trade) => {
      const [, reward] = trade?.riskReward?.split(':');
      return sum + parseFloat(reward);
    }, 0);
    const avgRR = totalTrades > 0 ? totalRR / totalTrades : 0;
    const avgRiskReward = `1:${avgRR?.toFixed(1)}`;

    const initialBalance = 10000;
    const pnlPercentage = (totalPnL / initialBalance) * 100;

    return {
      totalPnL,
      pnlPercentage,
      winRate,
      winningTrades,
      totalTrades,
      avgDuration,
      avgRiskReward
    };
  }, [filteredTrades]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleSort = (newSortConfig) => {
    setSortConfig(newSortConfig);
  };

  const handleTagUpdate = (tradeId, tags) => {
    setTrades((prevTrades) =>
      prevTrades?.map((trade) => (trade?.id === tradeId ? { ...trade, tags } : trade))
    );
  };

  const handleNoteUpdate = (tradeId, note) => {
    setTrades((prevTrades) =>
      prevTrades?.map((trade) => (trade?.id === tradeId ? { ...trade, note } : trade))
    );
  };

  const handleExport = ({ format, columns }) => {
    console.log('Exporting trades:', { format, columns, trades: sortedTrades });
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isCollapsed={sidebarCollapsed} onToggleCollapse={setSidebarCollapsed} />
      <MobileTabBar />
      <main
        className={`transition-smooth ${
          sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-60'
        } pb-20 lg:pb-8`}
      >
        <div className="p-4 md:p-6 lg:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                Trade Journal
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Comprehensive trade history with detailed analysis and performance tracking
              </p>
            </div>
            <Button
              onClick={() => setShowExportModal(true)}
              iconName="Download"
              iconPosition="left"
            >
              Export Trades
            </Button>
          </div>

          <TradeSummary summary={summary} />

          <TradeFilters
            onFilterChange={handleFilterChange}
            totalTrades={trades?.length}
            filteredCount={filteredTrades?.length}
          />

          <div className="hidden lg:block">
            <TradeTable
              trades={sortedTrades}
              sortConfig={sortConfig}
              onSort={handleSort}
              onTagUpdate={handleTagUpdate}
              onNoteUpdate={handleNoteUpdate}
            />
          </div>

          <div className="lg:hidden">
            <TradeCards
              trades={sortedTrades}
              onTagUpdate={handleTagUpdate}
              onNoteUpdate={handleNoteUpdate}
            />
          </div>
        </div>
      </main>
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        onExport={handleExport}
        totalTrades={sortedTrades?.length}
      />
    </div>
  );
};

export default TradeJournal;