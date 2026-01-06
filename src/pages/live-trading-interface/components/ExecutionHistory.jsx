import React from 'react';
import Icon from '../../../components/AppIcon';

const ExecutionHistory = ({ executions }) => {
  const getExecutionIcon = (type) => {
    switch (type) {
      case 'FILLED':
        return 'CheckCircle';
      case 'PARTIAL':
        return 'Clock';
      case 'REJECTED':
        return 'XCircle';
      default:
        return 'Activity';
    }
  };

  const getExecutionColor = (type) => {
    switch (type) {
      case 'FILLED':
        return 'text-success';
      case 'PARTIAL':
        return 'text-warning';
      case 'REJECTED':
        return 'text-error';
      default:
        return 'text-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-5 lg:p-6">
      <div className="flex items-center gap-3 mb-4 md:mb-5 lg:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center">
          <Icon name="History" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h3 className="text-base md:text-lg lg:text-xl font-heading font-semibold text-foreground">
            Execution History
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground caption">
            Recent trade executions
          </p>
        </div>
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-custom">
        {executions?.map((execution) => (
          <div
            key={execution?.id}
            className="bg-muted/30 rounded-lg p-3 md:p-4 hover:bg-muted/50 transition-smooth"
          >
            <div className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                execution?.type === 'FILLED' ? 'bg-success/20' :
                execution?.type === 'PARTIAL'? 'bg-warning/20' : 'bg-error/20'
              }`}>
                <Icon
                  name={getExecutionIcon(execution?.type)}
                  size={16}
                  color={`var(--color-${
                    execution?.type === 'FILLED' ? 'success' :
                    execution?.type === 'PARTIAL'? 'warning' : 'error'
                  })`}
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-foreground">
                    {execution?.symbol} • {execution?.orderType}
                  </span>
                  <span className={`text-xs font-medium caption ${getExecutionColor(execution?.type)}`}>
                    {execution?.type}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <div>
                    <p className="text-xs text-muted-foreground caption">Fill Price</p>
                    <p className="text-sm font-medium text-foreground data-text">
                      ${execution?.fillPrice?.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground caption">Lot Size</p>
                    <p className="text-sm font-medium text-foreground data-text">
                      {execution?.lotSize}
                    </p>
                  </div>
                </div>
                {execution?.slippage !== 0 && (
                  <div className="bg-warning/10 rounded px-2 py-1 mb-2">
                    <p className="text-xs text-warning caption">
                      Slippage: ${Math.abs(execution?.slippage)?.toFixed(2)}
                    </p>
                  </div>
                )}
                <p className="text-xs text-muted-foreground caption">
                  {execution?.timestamp}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {executions?.length === 0 && (
        <div className="py-8 text-center">
          <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-muted/50 flex items-center justify-center">
            <Icon name="History" size={24} color="var(--color-muted-foreground)" />
          </div>
          <p className="text-sm text-muted-foreground caption">
            No execution history
          </p>
        </div>
      )}
    </div>
  );
};

export default ExecutionHistory;