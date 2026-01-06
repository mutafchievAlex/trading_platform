import React from 'react';
import Icon from '../../../components/AppIcon';

const LiveSignalsFeed = ({ signals }) => {
  const getSignalTypeColor = (type) => {
    switch (type) {
      case 'entry':
        return 'text-success bg-success/20';
      case 'exit':
        return 'text-error bg-error/20';
      case 'update':
        return 'text-warning bg-warning/20';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const getSignalIcon = (type) => {
    switch (type) {
      case 'entry':
        return 'TrendingUp';
      case 'exit':
        return 'TrendingDown';
      case 'update':
        return 'RefreshCw';
      default:
        return 'Activity';
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return 'text-success';
    if (confidence >= 60) return 'text-warning';
    return 'text-error';
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="card h-full flex flex-col">
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
          <h3 className="text-lg font-heading font-semibold text-foreground">
            Live Signals Feed
          </h3>
        </div>
        <span className="text-xs text-muted-foreground caption">
          {signals?.length} signals
        </span>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-custom space-y-3">
        {signals?.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-8">
            <Icon name="Activity" size={48} color="var(--color-muted-foreground)" />
            <p className="text-sm text-muted-foreground mt-4">
              No signals yet. Waiting for trading opportunities...
            </p>
          </div>
        ) : (
          signals?.map((signal) => (
            <div
              key={signal?.id}
              className="bg-muted rounded-lg p-4 transition-smooth hover:bg-muted/80"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getSignalTypeColor(signal?.type)}`}>
                    <Icon
                      name={getSignalIcon(signal?.type)}
                      size={16}
                      color="currentColor"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {signal?.strategyName}
                    </p>
                    <p className="text-xs text-muted-foreground caption">
                      {formatTimestamp(signal?.timestamp)}
                    </p>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded caption ${getSignalTypeColor(signal?.type)}`}>
                  {signal?.type?.toUpperCase()}
                </span>
              </div>

              <div className="space-y-2 mb-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground caption">Direction</span>
                  <span className={`text-sm font-medium ${signal?.direction === 'LONG' ? 'text-success' : 'text-error'}`}>
                    {signal?.direction}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground caption">Price</span>
                  <span className="text-sm font-medium text-foreground data-text">
                    ${signal?.price?.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground caption">Confidence</span>
                  <span className={`text-sm font-medium ${getConfidenceColor(signal?.confidence)}`}>
                    {signal?.confidence}%
                  </span>
                </div>
              </div>

              <div className="bg-background rounded-lg p-3">
                <p className="text-xs text-muted-foreground caption mb-1">Reasoning</p>
                <p className="text-sm text-foreground">
                  {signal?.reasoning}
                </p>
              </div>

              {signal?.indicators && (
                <div className="mt-3 pt-3 border-t border-border">
                  <p className="text-xs text-muted-foreground caption mb-2">Key Indicators</p>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(signal?.indicators)?.map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground caption">{key}</span>
                        <span className="text-xs font-medium text-foreground data-text">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default LiveSignalsFeed;