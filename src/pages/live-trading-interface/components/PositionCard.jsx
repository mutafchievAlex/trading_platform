import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PositionCard = ({ position, onClose, onModify }) => {
  const isProfitable = position?.unrealizedPnL >= 0;
  const pnlPercentage = ((position?.unrealizedPnL / position?.entryValue) * 100)?.toFixed(2);

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-5 lg:p-6 transition-smooth hover:elevation-2">
      <div className="flex items-start justify-between mb-3 md:mb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-base md:text-lg lg:text-xl font-heading font-semibold text-foreground">
              {position?.symbol}
            </span>
            <span className={`px-2 py-0.5 text-xs font-medium rounded caption ${
              position?.type === 'BUY' ?'bg-success/20 text-success' :'bg-error/20 text-error'
            }`}>
              {position?.type}
            </span>
          </div>
          <p className="text-xs md:text-sm text-muted-foreground caption">
            Position #{position?.id} • Opened {position?.openTime}
          </p>
        </div>
        <button
          onClick={() => onClose(position?.id)}
          className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center rounded-lg hover:bg-muted transition-smooth"
          aria-label="Close position"
        >
          <Icon name="X" size={18} color="var(--color-muted-foreground)" />
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 mb-4">
        <div>
          <p className="text-xs text-muted-foreground caption mb-1">Entry Price</p>
          <p className="text-sm md:text-base font-medium text-foreground data-text">
            ${position?.entryPrice?.toFixed(2)}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground caption mb-1">Current Price</p>
          <p className="text-sm md:text-base font-medium text-foreground data-text">
            ${position?.currentPrice?.toFixed(2)}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground caption mb-1">Lot Size</p>
          <p className="text-sm md:text-base font-medium text-foreground data-text">
            {position?.lotSize}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground caption mb-1">Stop Loss</p>
          <p className="text-sm md:text-base font-medium text-foreground data-text">
            ${position?.stopLoss?.toFixed(2)}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground caption mb-1">Take Profit</p>
          <p className="text-sm md:text-base font-medium text-foreground data-text">
            ${position?.takeProfit?.toFixed(2)}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground caption mb-1">Margin Used</p>
          <p className="text-sm md:text-base font-medium text-foreground data-text">
            ${position?.marginUsed?.toFixed(2)}
          </p>
        </div>
        <div className="col-span-2">
          <p className="text-xs text-muted-foreground caption mb-1">Unrealized P&L</p>
          <div className="flex items-center gap-2">
            <p className={`text-base md:text-lg lg:text-xl font-heading font-semibold data-text ${
              isProfitable ? 'text-success' : 'text-error'
            }`}>
              {isProfitable ? '+' : ''}${position?.unrealizedPnL?.toFixed(2)}
            </p>
            <span className={`text-xs md:text-sm font-medium caption ${
              isProfitable ? 'text-success' : 'text-error'
            }`}>
              ({isProfitable ? '+' : ''}{pnlPercentage}%)
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <Button
          variant="outline"
          size="sm"
          iconName="Edit"
          iconPosition="left"
          onClick={() => onModify(position?.id)}
          className="flex-1"
        >
          Modify Position
        </Button>
        <Button
          variant="destructive"
          size="sm"
          iconName="XCircle"
          iconPosition="left"
          onClick={() => onClose(position?.id)}
          className="flex-1"
        >
          Close Position
        </Button>
      </div>
    </div>
  );
};

export default PositionCard;