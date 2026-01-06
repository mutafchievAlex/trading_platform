import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TradeCards = ({ trades, onTagUpdate, onNoteUpdate }) => {
  const [expandedId, setExpandedId] = useState(null);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [selectedTrade, setSelectedTrade] = useState(null);
  const [note, setNote] = useState('');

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
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleExpandToggle = (tradeId) => {
    setExpandedId(expandedId === tradeId ? null : tradeId);
  };

  const handleNoteClick = (trade) => {
    setSelectedTrade(trade);
    setNote(trade?.note || '');
    setShowNoteModal(true);
  };

  const handleSaveNote = () => {
    if (selectedTrade) {
      onNoteUpdate(selectedTrade?.id, note);
      setShowNoteModal(false);
      setSelectedTrade(null);
    }
  };

  return (
    <>
      <div className="space-y-4">
        {trades?.length === 0 ? (
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <div className="flex flex-col items-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                <Icon name="FileText" size={32} color="var(--color-muted-foreground)" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground mb-1">No trades found</p>
                <p className="text-xs text-muted-foreground caption">
                  Try adjusting your filters to see more results
                </p>
              </div>
            </div>
          </div>
        ) : (
          trades?.map((trade) => {
            const isProfitable = trade?.pnl > 0;
            const isBreakeven = trade?.pnl === 0;
            const isExpanded = expandedId === trade?.id;

            return (
              <div key={trade?.id} className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-base font-heading font-semibold text-foreground">
                          {trade?.symbol}
                        </span>
                        <span
                          className={`px-2 py-0.5 text-xs font-medium rounded caption ${
                            trade?.direction === 'LONG' ?'bg-success/20 text-success' :'bg-error/20 text-error'
                          }`}
                        >
                          {trade?.direction}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground caption">
                        {formatDateTime(trade?.entryTime)}
                      </p>
                    </div>
                    <div className="text-right">
                      <div
                        className={`text-lg font-heading font-bold data-text ${
                          isProfitable
                            ? 'text-success'
                            : isBreakeven
                            ? 'text-muted-foreground'
                            : 'text-error'
                        }`}
                      >
                        {formatCurrency(trade?.pnl)}
                      </div>
                      <p className="text-xs text-muted-foreground caption">
                        {trade?.pnlPercentage > 0 ? '+' : ''}
                        {trade?.pnlPercentage?.toFixed(2)}%
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <p className="text-xs text-muted-foreground caption mb-1">Entry Price</p>
                      <p className="text-sm font-medium text-foreground data-text">
                        {formatCurrency(trade?.entryPrice)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground caption mb-1">Exit Price</p>
                      <p className="text-sm font-medium text-foreground data-text">
                        {formatCurrency(trade?.exitPrice)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground caption mb-1">Size</p>
                      <p className="text-sm font-medium text-foreground data-text">{trade?.size}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground caption mb-1">Strategy</p>
                      <p className="text-sm font-medium text-foreground">{trade?.strategy}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {trade?.tags?.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-0.5 text-xs font-medium bg-primary/20 text-primary rounded caption"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleNoteClick(trade)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted transition-smooth"
                        aria-label="Add note"
                      >
                        <Icon
                          name={trade?.note ? 'FileText' : 'Plus'}
                          size={18}
                          color={
                            trade?.note ? 'var(--color-primary)' : 'var(--color-muted-foreground)'
                          }
                        />
                      </button>
                      <button
                        onClick={() => handleExpandToggle(trade?.id)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted transition-smooth"
                        aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
                      >
                        <Icon
                          name={isExpanded ? 'ChevronUp' : 'ChevronDown'}
                          size={18}
                          color="var(--color-foreground)"
                        />
                      </button>
                    </div>
                  </div>
                </div>
                {isExpanded && (
                  <div className="border-t border-border bg-muted/30 p-4 space-y-4">
                    <div>
                      <h4 className="text-sm font-heading font-semibold text-foreground mb-2">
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
                          <span className="text-muted-foreground">RSI:</span>
                          <span className="text-foreground data-text">{trade?.indicators?.rsi}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-heading font-semibold text-foreground mb-2">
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
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-heading font-semibold text-foreground mb-2">
                        Cost Analysis
                      </h4>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-xs text-muted-foreground caption mb-1">Slippage</p>
                          <p className="text-sm font-medium text-foreground data-text">
                            {formatCurrency(trade?.slippage)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground caption mb-1">Commission</p>
                          <p className="text-sm font-medium text-foreground data-text">
                            {formatCurrency(trade?.commission)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {trade?.note && (
                      <div>
                        <h4 className="text-sm font-heading font-semibold text-foreground mb-2">
                          Trade Notes
                        </h4>
                        <p className="text-sm text-muted-foreground">{trade?.note}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
      {showNoteModal && (
        <>
          <div
            className="fixed inset-0 bg-background z-200"
            onClick={() => setShowNoteModal(false)}
          />
          <div className="fixed inset-0 flex items-center justify-center z-300 p-4">
            <div className="bg-card border border-border rounded-lg w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-heading font-semibold text-foreground">Trade Notes</h3>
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

export default TradeCards;