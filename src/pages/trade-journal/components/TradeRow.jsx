import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TradeRow = ({ trade, onTagUpdate, onNoteUpdate }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [note, setNote] = useState(trade?.note || '');

  const isProfitable = trade?.pnl > 0;
  const isBreakeven = trade?.pnl === 0;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    })?.format(value);
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString)?.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleSaveNote = () => {
    onNoteUpdate(trade?.id, note);
    setShowNoteModal(false);
  };

  return (
    <>
      <tr className="border-b border-border hover:bg-muted/50 transition-smooth">
        <td className="px-4 py-3">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted transition-smooth"
            aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
          >
            <Icon
              name={isExpanded ? 'ChevronDown' : 'ChevronRight'}
              size={18}
              color="var(--color-foreground)"
            />
          </button>
        </td>
        <td className="px-4 py-3">
          <div className="text-sm text-foreground">{formatDateTime(trade?.entryTime)}</div>
          <div className="text-xs text-muted-foreground caption mt-0.5">
            {formatDateTime(trade?.exitTime)}
          </div>
        </td>
        <td className="px-4 py-3">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-foreground">{trade?.symbol}</span>
            <span
              className={`px-2 py-0.5 text-xs font-medium rounded caption ${
                trade?.direction === 'LONG' ?'bg-success/20 text-success' :'bg-error/20 text-error'
              }`}
            >
              {trade?.direction}
            </span>
          </div>
        </td>
        <td className="px-4 py-3">
          <span className="text-sm text-foreground data-text">{trade?.size}</span>
        </td>
        <td className="px-4 py-3">
          <div className="text-sm text-foreground data-text">{formatCurrency(trade?.entryPrice)}</div>
          <div className="text-xs text-muted-foreground caption mt-0.5">
            {formatCurrency(trade?.exitPrice)}
          </div>
        </td>
        <td className="px-4 py-3">
          <div
            className={`text-sm font-medium data-text ${
              isProfitable
                ? 'text-success'
                : isBreakeven
                ? 'text-muted-foreground'
                : 'text-error'
            }`}
          >
            {formatCurrency(trade?.pnl)}
          </div>
          <div className="text-xs text-muted-foreground caption mt-0.5">
            {trade?.pnlPercentage > 0 ? '+' : ''}
            {trade?.pnlPercentage?.toFixed(2)}%
          </div>
        </td>
        <td className="px-4 py-3">
          <span className="text-sm text-foreground">{trade?.strategy}</span>
        </td>
        <td className="px-4 py-3">
          <div className="flex items-center space-x-2">
            {trade?.tags?.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-0.5 text-xs font-medium bg-primary/20 text-primary rounded caption"
              >
                {tag}
              </span>
            ))}
            <button
              onClick={() => setShowNoteModal(true)}
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-muted transition-smooth"
              aria-label="Add note"
            >
              <Icon
                name={trade?.note ? 'FileText' : 'Plus'}
                size={16}
                color={trade?.note ? 'var(--color-primary)' : 'var(--color-muted-foreground)'}
              />
            </button>
          </div>
        </td>
      </tr>
      {isExpanded && (
        <tr className="border-b border-border bg-muted/30">
          <td colSpan="8" className="px-4 py-4">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <h4 className="text-sm font-heading font-semibold text-foreground mb-3">
                    Entry Analysis
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Reason:</span>
                      <span className="text-foreground">{trade?.entryReason}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">EMA 20:</span>
                      <span className="text-foreground data-text">
                        {formatCurrency(trade?.indicators?.ema20)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">EMA 50:</span>
                      <span className="text-foreground data-text">
                        {formatCurrency(trade?.indicators?.ema50)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">RSI:</span>
                      <span className="text-foreground data-text">{trade?.indicators?.rsi}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">ATR:</span>
                      <span className="text-foreground data-text">
                        {formatCurrency(trade?.indicators?.atr)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-lg p-4">
                  <h4 className="text-sm font-heading font-semibold text-foreground mb-3">
                    Exit Analysis
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Reason:</span>
                      <span className="text-foreground">{trade?.exitReason}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="text-foreground">{trade?.duration}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Risk/Reward:</span>
                      <span className="text-foreground data-text">{trade?.riskReward}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Max Favorable:</span>
                      <span className="text-success data-text">
                        {formatCurrency(trade?.maxFavorable)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Max Adverse:</span>
                      <span className="text-error data-text">
                        {formatCurrency(trade?.maxAdverse)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-4">
                <h4 className="text-sm font-heading font-semibold text-foreground mb-3">
                  Cost Analysis
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="text-xs text-muted-foreground caption mb-1">Slippage</div>
                    <div className="text-sm font-medium text-foreground data-text">
                      {formatCurrency(trade?.slippage)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground caption mb-1">Spread</div>
                    <div className="text-sm font-medium text-foreground data-text">
                      {formatCurrency(trade?.spread)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground caption mb-1">Commission</div>
                    <div className="text-sm font-medium text-foreground data-text">
                      {formatCurrency(trade?.commission)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground caption mb-1">Total Cost</div>
                    <div className="text-sm font-medium text-error data-text">
                      {formatCurrency(trade?.slippage + trade?.spread + trade?.commission)}
                    </div>
                  </div>
                </div>
              </div>

              {trade?.note && (
                <div className="bg-card border border-border rounded-lg p-4">
                  <h4 className="text-sm font-heading font-semibold text-foreground mb-2">
                    Trade Notes
                  </h4>
                  <p className="text-sm text-muted-foreground">{trade?.note}</p>
                </div>
              )}
            </div>
          </td>
        </tr>
      )}
      {showNoteModal && (
        <>
          <div
            className="fixed inset-0 bg-background z-200"
            onClick={() => setShowNoteModal(false)}
          />
          <div className="fixed inset-0 flex items-center justify-center z-300 p-4">
            <div className="bg-card border border-border rounded-lg w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-heading font-semibold text-foreground">
                  Trade Notes
                </h3>
                <button
                  onClick={() => setShowNoteModal(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted transition-smooth"
                  aria-label="Close modal"
                >
                  <Icon name="X" size={20} color="var(--color-foreground)" />
                </button>
              </div>
              <textarea
                value={note}
                onChange={(e) => setNote(e?.target?.value)}
                placeholder="Add notes about this trade..."
                className="w-full h-32 px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <div className="flex items-center justify-end space-x-3 mt-4">
                <Button variant="outline" onClick={() => setShowNoteModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveNote}>Save Note</Button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default TradeRow;