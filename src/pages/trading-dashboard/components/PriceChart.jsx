import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

const PriceChart = () => {
  const [timeframe, setTimeframe] = useState('5m');
  const [chartData, setChartData] = useState([]);
  const [currentPrice, setCurrentPrice] = useState(2645.32);
  const [priceChange, setPriceChange] = useState(12.45);
  const [priceChangePercent, setPriceChangePercent] = useState(0.47);

  const timeframes = [
    { value: '1m', label: '1M' },
    { value: '5m', label: '5M' },
    { value: '15m', label: '15M' },
    { value: '1h', label: '1H' }
  ];

  const sessions = [
    { name: 'Asia', color: '#F59E0B', active: false },
    { name: 'London', color: '#10B981', active: true },
    { name: 'NY', color: '#0EA5E9', active: false }
  ];

  useEffect(() => {
    const generateMockData = () => {
      const data = [];
      const basePrice = 2640;
      const now = new Date();
      
      for (let i = 50; i >= 0; i--) {
        const time = new Date(now.getTime() - i * (timeframe === '1m' ? 60000 : timeframe === '5m' ? 300000 : timeframe === '15m' ? 900000 : 3600000));
        const volatility = Math.random() * 10 - 5;
        const price = basePrice + volatility + (Math.sin(i / 10) * 15);
        
        data?.push({
          time: time?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          price: parseFloat(price?.toFixed(2)),
          high: parseFloat((price + Math.random() * 3)?.toFixed(2)),
          low: parseFloat((price - Math.random() * 3)?.toFixed(2))
        });
      }
      return data;
    };

    setChartData(generateMockData());

    const interval = setInterval(() => {
      const newPrice = currentPrice + (Math.random() * 2 - 1);
      setCurrentPrice(parseFloat(newPrice?.toFixed(2)));
      setPriceChange(parseFloat((newPrice - 2632.87)?.toFixed(2)));
      setPriceChangePercent(parseFloat((((newPrice - 2632.87) / 2632.87) * 100)?.toFixed(2)));
    }, 2000);

    return () => clearInterval(interval);
  }, [timeframe]);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 elevation-2">
          <p className="text-xs text-muted-foreground mb-1">{payload?.[0]?.payload?.time}</p>
          <p className="text-sm font-medium text-foreground">Price: ${payload?.[0]?.value}</p>
          <p className="text-xs text-success">High: ${payload?.[0]?.payload?.high}</p>
          <p className="text-xs text-error">Low: ${payload?.[0]?.payload?.low}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 h-full flex flex-col">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4 md:mb-6 gap-4">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
            <Icon name="TrendingUp" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">XAUUSD Live Chart</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xl md:text-2xl font-heading font-bold text-foreground data-text">${currentPrice}</span>
              <span className={`text-sm md:text-base font-medium ${priceChange >= 0 ? 'text-success' : 'text-error'}`}>
                {priceChange >= 0 ? '+' : ''}{priceChange} ({priceChangePercent >= 0 ? '+' : ''}{priceChangePercent}%)
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
            {timeframes?.map((tf) => (
              <button
                key={tf?.value}
                onClick={() => setTimeframe(tf?.value)}
                className={`px-3 md:px-4 py-1.5 md:py-2 rounded-md text-xs md:text-sm font-medium transition-smooth ${
                  timeframe === tf?.value
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tf?.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-4">
        <span className="text-xs md:text-sm text-muted-foreground caption">Trading Sessions:</span>
        {sessions?.map((session) => (
          <div key={session?.name} className="flex items-center gap-1.5 md:gap-2">
            <div 
              className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full ${session?.active ? 'animate-pulse' : ''}`}
              style={{ backgroundColor: session?.active ? session?.color : 'var(--color-muted)' }}
            />
            <span className={`text-xs md:text-sm caption ${session?.active ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
              {session?.name}
            </span>
          </div>
        ))}
      </div>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.3} />
            <XAxis 
              dataKey="time" 
              stroke="var(--color-muted-foreground)"
              tick={{ fill: 'var(--color-muted-foreground)', fontSize: 11 }}
              tickLine={{ stroke: 'var(--color-border)' }}
            />
            <YAxis 
              domain={['dataMin - 5', 'dataMax + 5']}
              stroke="var(--color-muted-foreground)"
              tick={{ fill: 'var(--color-muted-foreground)', fontSize: 11 }}
              tickLine={{ stroke: 'var(--color-border)' }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke="var(--color-primary)" 
              strokeWidth={2}
              fill="url(#priceGradient)"
              dot={false}
              activeDot={{ r: 4, fill: 'var(--color-primary)' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 md:gap-4 mt-4 pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs md:text-sm text-muted-foreground caption">Live Data Feed</span>
        </div>
        <div className="flex items-center gap-3 md:gap-4 text-xs md:text-sm">
          <div className="flex items-center gap-1.5">
            <span className="text-muted-foreground caption">Spread:</span>
            <span className="text-foreground font-medium data-text">0.3</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-muted-foreground caption">Daily Range:</span>
            <span className="text-foreground font-medium data-text">$18.45</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceChart;