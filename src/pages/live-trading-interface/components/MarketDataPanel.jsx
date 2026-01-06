import React from 'react';
import Icon from '../../../components/AppIcon';

const MarketDataPanel = ({ marketData }) => {
  const spread = (marketData?.ask - marketData?.bid)?.toFixed(2);
  const spreadPips = (spread * 10)?.toFixed(1);

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-5 lg:p-6">
      <div className="flex items-center gap-3 mb-4 md:mb-5 lg:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-accent/20 flex items-center justify-center">
          <Icon name="Activity" size={20} color="var(--color-accent)" />
        </div>
        <div>
          <h3 className="text-base md:text-lg lg:text-xl font-heading font-semibold text-foreground">
            Market Data
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground caption">
            Real-time XAUUSD pricing
          </p>
        </div>
      </div>
      <div className="space-y-4 md:space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-success/10 rounded-lg p-3 md:p-4">
            <p className="text-xs text-muted-foreground caption mb-1">BID</p>
            <p className="text-xl md:text-2xl lg:text-3xl font-heading font-bold text-success data-text">
              {marketData?.bid?.toFixed(2)}
            </p>
          </div>
          <div className="bg-error/10 rounded-lg p-3 md:p-4">
            <p className="text-xs text-muted-foreground caption mb-1">ASK</p>
            <p className="text-xl md:text-2xl lg:text-3xl font-heading font-bold text-error data-text">
              {marketData?.ask?.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="bg-muted/50 rounded-lg p-3 md:p-4">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs md:text-sm text-muted-foreground caption">Spread</span>
            <span className="text-sm md:text-base font-semibold text-foreground data-text">
              ${spread} ({spreadPips} pips)
            </span>
          </div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs md:text-sm text-muted-foreground caption">Daily High</span>
            <span className="text-sm md:text-base font-medium text-foreground data-text">
              ${marketData?.high?.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs md:text-sm text-muted-foreground caption">Daily Low</span>
            <span className="text-sm md:text-base font-medium text-foreground data-text">
              ${marketData?.low?.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs md:text-sm text-muted-foreground caption">24h Change</span>
            <span className={`text-sm md:text-base font-semibold data-text ${
              marketData?.change >= 0 ? 'text-success' : 'text-error'
            }`}>
              {marketData?.change >= 0 ? '+' : ''}{marketData?.change?.toFixed(2)}%
            </span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm md:text-base font-heading font-semibold text-foreground">
              Market Depth
            </h4>
            <span className="text-xs text-muted-foreground caption">
              Last updated: {marketData?.lastUpdate}
            </span>
          </div>
          <div className="space-y-2">
            {marketData?.depth?.map((level, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="text-xs md:text-sm font-medium text-foreground data-text w-20">
                  ${level?.price?.toFixed(2)}
                </span>
                <div className="flex-1 h-6 bg-muted rounded overflow-hidden">
                  <div
                    className={`h-full ${
                      level?.type === 'bid' ? 'bg-success/30' : 'bg-error/30'
                    }`}
                    style={{ width: `${level?.volume}%` }}
                  />
                </div>
                <span className="text-xs md:text-sm text-muted-foreground caption w-16 text-right">
                  {level?.volume}%
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-primary/10 rounded-lg p-3 md:p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Zap" size={16} color="var(--color-primary)" />
            <span className="text-xs md:text-sm font-medium text-primary">
              Market Status
            </span>
          </div>
          <p className="text-xs text-muted-foreground caption">
            {marketData?.session} Session • Volatility: {marketData?.volatility}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MarketDataPanel;