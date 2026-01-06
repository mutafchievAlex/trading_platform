import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/ui/Sidebar';
import MobileTabBar from '../../components/ui/MobileTabBar';
import PositionCard from './components/PositionCard';
import OrderForm from './components/OrderForm';
import MarketDataPanel from './components/MarketDataPanel';
import OrderBookTable from './components/OrderBookTable';
import ExecutionHistory from './components/ExecutionHistory';
import EmergencyControls from './components/EmergencyControls';
import Icon from '../../components/AppIcon';

const LiveTradingInterface = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentPrice, setCurrentPrice] = useState(2645.80);

  const [positions, setPositions] = useState([
    {
      id: 'POS-2026-001',
      symbol: 'XAUUSD',
      type: 'BUY',
      entryPrice: 2642.50,
      currentPrice: 2645.80,
      lotSize: 0.50,
      stopLoss: 2638.00,
      takeProfit: 2655.00,
      marginUsed: 1321.25,
      unrealizedPnL: 165.00,
      entryValue: 13212.50,
      openTime: '2026-01-05 14:23:15'
    },
    {
      id: 'POS-2026-002',
      symbol: 'XAUUSD',
      type: 'SELL',
      entryPrice: 2648.20,
      currentPrice: 2645.80,
      lotSize: 0.30,
      stopLoss: 2653.00,
      takeProfit: 2640.00,
      marginUsed: 794.46,
      unrealizedPnL: 72.00,
      entryValue: 7944.60,
      openTime: '2026-01-05 15:45:30'
    },
    {
      id: 'POS-2026-003',
      symbol: 'XAUUSD',
      type: 'BUY',
      entryPrice: 2644.00,
      currentPrice: 2645.80,
      lotSize: 0.20,
      stopLoss: 2640.50,
      takeProfit: 2650.00,
      marginUsed: 528.80,
      unrealizedPnL: 36.00,
      entryValue: 5288.00,
      openTime: '2026-01-05 16:12:45'
    }
  ]);

  const [pendingOrders, setPendingOrders] = useState([
    {
      id: 'ORD-2026-101',
      type: 'BUY_LIMIT',
      symbol: 'XAUUSD',
      lotSize: 0.40,
      entryPrice: 2640.00,
      stopLoss: 2635.00,
      takeProfit: 2650.00,
      status: 'PENDING'
    },
    {
      id: 'ORD-2026-102',
      type: 'SELL_STOP',
      symbol: 'XAUUSD',
      lotSize: 0.25,
      entryPrice: 2650.00,
      stopLoss: 2655.00,
      takeProfit: 2642.00,
      status: 'PENDING'
    }
  ]);

  const [executionHistory, setExecutionHistory] = useState([
    {
      id: 'EXE-2026-501',
      symbol: 'XAUUSD',
      orderType: 'BUY',
      type: 'FILLED',
      fillPrice: 2642.50,
      lotSize: 0.50,
      slippage: 0.20,
      timestamp: '2026-01-05 14:23:15'
    },
    {
      id: 'EXE-2026-502',
      symbol: 'XAUUSD',
      orderType: 'SELL',
      type: 'FILLED',
      fillPrice: 2648.20,
      lotSize: 0.30,
      slippage: -0.15,
      timestamp: '2026-01-05 15:45:30'
    },
    {
      id: 'EXE-2026-503',
      symbol: 'XAUUSD',
      orderType: 'BUY',
      type: 'PARTIAL',
      fillPrice: 2644.00,
      lotSize: 0.20,
      slippage: 0.00,
      timestamp: '2026-01-05 16:12:45'
    },
    {
      id: 'EXE-2026-504',
      symbol: 'XAUUSD',
      orderType: 'SELL',
      type: 'REJECTED',
      fillPrice: 2646.50,
      lotSize: 0.15,
      slippage: 0.00,
      timestamp: '2026-01-05 16:45:20'
    }
  ]);

  const [marketData, setMarketData] = useState({
    bid: 2645.60,
    ask: 2645.80,
    high: 2652.30,
    low: 2638.50,
    change: 0.42,
    session: 'London',
    volatility: 'Medium',
    lastUpdate: '20:23:33',
    depth: [
      { price: 2645.80, volume: 85, type: 'ask' },
      { price: 2645.90, volume: 65, type: 'ask' },
      { price: 2646.00, volume: 45, type: 'ask' },
      { price: 2645.60, volume: 75, type: 'bid' },
      { price: 2645.50, volume: 55, type: 'bid' },
      { price: 2645.40, volume: 40, type: 'bid' }
    ]
  });

  useEffect(() => {
    const priceInterval = setInterval(() => {
      const change = (Math.random() - 0.5) * 0.5;
      const newPrice = currentPrice + change;
      setCurrentPrice(newPrice);

      setMarketData(prev => ({
        ...prev,
        bid: newPrice - 0.20,
        ask: newPrice,
        lastUpdate: new Date()?.toLocaleTimeString('en-US', { hour12: false })
      }));

      setPositions(prev => prev?.map(pos => {
        const priceDiff = newPrice - pos?.entryPrice;
        const pnl = pos?.type === 'BUY' 
          ? priceDiff * pos?.lotSize * 100
          : -priceDiff * pos?.lotSize * 100;
        
        return {
          ...pos,
          currentPrice: newPrice,
          unrealizedPnL: pnl
        };
      }));
    }, 2000);

    return () => clearInterval(priceInterval);
  }, [currentPrice]);

  const handleClosePosition = (positionId) => {
    setPositions(prev => prev?.filter(pos => pos?.id !== positionId));
    setExecutionHistory(prev => [{
      id: `EXE-2026-${Date.now()}`,
      symbol: 'XAUUSD',
      orderType: 'CLOSE',
      type: 'FILLED',
      fillPrice: currentPrice,
      lotSize: 0.50,
      slippage: 0.10,
      timestamp: new Date()?.toLocaleString('en-US', { 
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      })
    }, ...prev]);
  };

  const handleModifyPosition = (positionId) => {
    console.log('Modify position:', positionId);
  };

  const handleOrderSubmit = (orderData) => {
    const newOrder = {
      id: `ORD-2026-${Date.now()}`,
      type: orderData?.tradeDirection === 'buy' ? 'BUY_LIMIT' : 'SELL_LIMIT',
      symbol: 'XAUUSD',
      lotSize: orderData?.lotSize,
      entryPrice: orderData?.limitPrice || currentPrice,
      stopLoss: orderData?.stopLoss,
      takeProfit: orderData?.takeProfit,
      status: 'PENDING'
    };
    setPendingOrders(prev => [newOrder, ...prev]);
  };

  const handleCancelOrder = (orderId) => {
    setPendingOrders(prev => prev?.filter(order => order?.id !== orderId));
  };

  const handleModifyOrder = (orderId) => {
    console.log('Modify order:', orderId);
  };

  const handleKillSwitch = () => {
    setPositions([]);
    setPendingOrders([]);
    console.log('Kill switch activated');
  };

  const handleSuspendStrategies = () => {
    console.log('All strategies suspended');
  };

  const handleCloseAll = () => {
    setPositions([]);
    console.log('All positions closed');
  };

  const totalPnL = positions?.reduce((sum, pos) => sum + pos?.unrealizedPnL, 0);
  const totalMargin = positions?.reduce((sum, pos) => sum + pos?.marginUsed, 0);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isCollapsed={sidebarCollapsed} onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <MobileTabBar />
      <main className={`lg:${sidebarCollapsed ? 'ml-20' : 'ml-60'} transition-smooth pb-20 lg:pb-0`}>
        <div className="p-4 md:p-6 lg:p-8">
          <div className="mb-6 md:mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                  Live Trading Interface
                </h1>
                <p className="text-sm md:text-base text-muted-foreground caption">
                  Real-time order management and position monitoring
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="bg-card border border-border rounded-lg px-4 py-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    <span className="text-xs md:text-sm font-medium text-foreground">
                      Live Trading Active
                    </span>
                  </div>
                </div>
                <div className="bg-card border border-border rounded-lg px-4 py-2">
                  <p className="text-xs text-muted-foreground caption mb-1">Total P&L</p>
                  <p className={`text-base md:text-lg font-heading font-bold data-text ${
                    totalPnL >= 0 ? 'text-success' : 'text-error'
                  }`}>
                    {totalPnL >= 0 ? '+' : ''}${totalPnL?.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 lg:gap-8">
            <div className="lg:col-span-3 space-y-4 md:space-y-6">
              <OrderForm onSubmit={handleOrderSubmit} currentPrice={currentPrice} />
              <EmergencyControls
                onKillSwitch={handleKillSwitch}
                onSuspendStrategies={handleSuspendStrategies}
                onCloseAll={handleCloseAll}
              />
            </div>

            <div className="lg:col-span-6 space-y-4 md:space-y-6">
              <div className="bg-card border border-border rounded-lg p-4 md:p-5 lg:p-6">
                <div className="flex items-center justify-between mb-4 md:mb-5 lg:mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                      <Icon name="Briefcase" size={20} color="var(--color-primary)" />
                    </div>
                    <div>
                      <h2 className="text-base md:text-lg lg:text-xl font-heading font-semibold text-foreground">
                        Active Positions
                      </h2>
                      <p className="text-xs md:text-sm text-muted-foreground caption">
                        {positions?.length} open trades • Margin: ${totalMargin?.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {positions?.map(position => (
                    <PositionCard
                      key={position?.id}
                      position={position}
                      onClose={handleClosePosition}
                      onModify={handleModifyPosition}
                    />
                  ))}
                </div>

                {positions?.length === 0 && (
                  <div className="py-12 text-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center">
                      <Icon name="Briefcase" size={32} color="var(--color-muted-foreground)" />
                    </div>
                    <p className="text-sm md:text-base text-muted-foreground caption">
                      No active positions
                    </p>
                  </div>
                )}
              </div>

              <OrderBookTable
                orders={pendingOrders}
                onCancel={handleCancelOrder}
                onModify={handleModifyOrder}
              />
            </div>

            <div className="lg:col-span-3 space-y-4 md:space-y-6">
              <MarketDataPanel marketData={marketData} />
              <ExecutionHistory executions={executionHistory} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LiveTradingInterface;