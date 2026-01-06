import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ActivePositions = () => {
  const [positions, setPositions] = useState([
    {
      id: 1,
      symbol: 'XAUUSD',
      type: 'BUY',
      lots: 0.5,
      entryPrice: 2638.45,
      currentPrice: 2645.32,
      stopLoss: 2628.45,
      takeProfit: 2658.45,
      pnl: 343.50,
      pnlPercent: 1.30,
      openTime: '2026-01-05 14:23:15'
    },
    {
      id: 2,
      symbol: 'XAUUSD',
      type: 'SELL',
      lots: 0.3,
      entryPrice: 2642.80,
      currentPrice: 2645.32,
      stopLoss: 2652.80,
      takeProfit: 2622.80,
      pnl: -75.60,
      pnlPercent: -0.29,
      openTime: '2026-01-05 15:45:32'
    },
    {
      id: 3,
      symbol: 'XAUUSD',
      type: 'BUY',
      lots: 0.7,
      entryPrice: 2635.20,
      currentPrice: 2645.32,
      stopLoss: 2625.20,
      takeProfit: 2655.20,
      pnl: 707.40,
      pnlPercent: 2.68,
      openTime: '2026-01-05 16:12:48'
    }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPositions(prev => prev?.map(pos => {
        const priceChange = (Math.random() * 2 - 1);
        const newCurrentPrice = parseFloat((pos?.currentPrice + priceChange)?.toFixed(2));
        const priceDiff = pos?.type === 'BUY' ? 
          (newCurrentPrice - pos?.entryPrice) : 
          (pos?.entryPrice - newCurrentPrice);
        const newPnl = parseFloat((priceDiff * pos?.lots * 100)?.toFixed(2));
        const newPnlPercent = parseFloat(((priceDiff / pos?.entryPrice) * 100)?.toFixed(2));

        return {
          ...pos,
          currentPrice: newCurrentPrice,
          pnl: newPnl,
          pnlPercent: newPnlPercent
        };
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleClosePosition = (id) => {
    setPositions(prev => prev?.filter(pos => pos?.id !== id));
  };

  const totalPnL = positions?.reduce((sum, pos) => sum + pos?.pnl, 0);

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
            <Icon name="Activity" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">Active Positions</h2>
            <p className="text-xs md:text-sm text-muted-foreground caption">{positions?.length} open trades</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs md:text-sm text-muted-foreground caption">Total P&L</p>
          <p className={`text-base md:text-lg font-heading font-bold data-text ${totalPnL >= 0 ? 'text-success' : 'text-error'}`}>
            {totalPnL >= 0 ? '+' : ''}${Math.abs(totalPnL)?.toFixed(2)}
          </p>
        </div>
      </div>
      <div className="space-y-3 md:space-y-4">
        {positions?.length === 0 ? (
          <div className="text-center py-8 md:py-12">
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
              <Icon name="TrendingUp" size={32} color="var(--color-muted-foreground)" />
            </div>
            <p className="text-sm md:text-base text-muted-foreground">No active positions</p>
          </div>
        ) : (
          positions?.map((position) => (
            <div key={position?.id} className="bg-background border border-border rounded-lg p-3 md:p-4 transition-smooth hover:elevation-1">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2 md:gap-3">
                  <span className={`px-2 md:px-3 py-1 text-xs md:text-sm font-medium rounded caption ${
                    position?.type === 'BUY' ? 'bg-success/20 text-success' : 'bg-error/20 text-error'
                  }`}>
                    {position?.type}
                  </span>
                  <div>
                    <p className="text-sm md:text-base font-heading font-semibold text-foreground">{position?.symbol}</p>
                    <p className="text-xs text-muted-foreground caption">{position?.lots} lots</p>
                  </div>
                </div>
                <button
                  onClick={() => handleClosePosition(position?.id)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-error/20 transition-smooth group"
                  aria-label="Close position"
                >
                  <Icon name="X" size={16} color="var(--color-error)" className="group-hover:scale-110 transition-smooth" />
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-3">
                <div>
                  <p className="text-xs text-muted-foreground caption mb-1">Entry</p>
                  <p className="text-sm md:text-base font-medium text-foreground data-text">${position?.entryPrice}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground caption mb-1">Current</p>
                  <p className="text-sm md:text-base font-medium text-foreground data-text">${position?.currentPrice}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground caption mb-1">Stop Loss</p>
                  <p className="text-sm md:text-base font-medium text-error data-text">${position?.stopLoss}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground caption mb-1">Take Profit</p>
                  <p className="text-sm md:text-base font-medium text-success data-text">${position?.takeProfit}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div>
                  <p className="text-xs text-muted-foreground caption mb-1">Opened</p>
                  <p className="text-xs md:text-sm text-foreground">{position?.openTime}</p>
                </div>
                <div className="text-right">
                  <p className={`text-base md:text-lg font-heading font-bold data-text ${position?.pnl >= 0 ? 'text-success' : 'text-error'}`}>
                    {position?.pnl >= 0 ? '+' : ''}${Math.abs(position?.pnl)?.toFixed(2)}
                  </p>
                  <p className={`text-xs md:text-sm caption ${position?.pnl >= 0 ? 'text-success' : 'text-error'}`}>
                    {position?.pnlPercent >= 0 ? '+' : ''}{position?.pnlPercent}%
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActivePositions;