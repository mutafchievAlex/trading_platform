import React, { useState } from 'react';

import Button from '../../../components/ui/Button';

const StrategyCard = ({ strategy, onToggle, onUpdateParameters, onViewDetails }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [parameters, setParameters] = useState(strategy?.parameters);
  const [hasChanges, setHasChanges] = useState(false);

  const handleParameterChange = (key, value) => {
    setParameters(prev => ({
      ...prev,
      [key]: value
    }));
    setHasChanges(true);
  };

  const handleSaveParameters = () => {
    onUpdateParameters(strategy?.id, parameters);
    setHasChanges(false);
  };

  const handleResetParameters = () => {
    setParameters(strategy?.parameters);
    setHasChanges(false);
  };

  const getStatusColor = () => {
    if (!strategy?.enabled) return 'text-muted-foreground';
    return strategy?.status === 'active' ? 'text-success' : 'text-warning';
  };

  const getStatusBgColor = () => {
    if (!strategy?.enabled) return 'bg-muted';
    return strategy?.status === 'active' ? 'bg-success/20' : 'bg-warning/20';
  };

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-heading font-semibold text-foreground truncate">
              {strategy?.name}
            </h3>
            <span className={`px-2 py-1 text-xs font-medium rounded caption ${getStatusBgColor()} ${getStatusColor()}`}>
              {strategy?.enabled ? strategy?.status?.toUpperCase() : 'DISABLED'}
            </span>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {strategy?.description}
          </p>
        </div>
        <button
          onClick={() => onToggle(strategy?.id)}
          className={`flex-shrink-0 ml-4 w-12 h-6 rounded-full transition-smooth ${
            strategy?.enabled ? 'bg-success' : 'bg-muted'
          }`}
          aria-label={strategy?.enabled ? 'Disable strategy' : 'Enable strategy'}
        >
          <div
            className={`w-5 h-5 bg-white rounded-full transition-smooth ${
              strategy?.enabled ? 'translate-x-6' : 'translate-x-0.5'
            }`}
          />
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-4">
        <div className="bg-muted rounded-lg p-3">
          <p className="text-xs text-muted-foreground caption mb-1">Win Rate</p>
          <p className="text-base md:text-lg font-heading font-semibold text-foreground data-text">
            {strategy?.metrics?.winRate}%
          </p>
        </div>
        <div className="bg-muted rounded-lg p-3">
          <p className="text-xs text-muted-foreground caption mb-1">Total Trades</p>
          <p className="text-base md:text-lg font-heading font-semibold text-foreground data-text">
            {strategy?.metrics?.totalTrades}
          </p>
        </div>
        <div className="bg-muted rounded-lg p-3">
          <p className="text-xs text-muted-foreground caption mb-1">Profit Factor</p>
          <p className="text-base md:text-lg font-heading font-semibold text-success data-text">
            {strategy?.metrics?.profitFactor}
          </p>
        </div>
        <div className="bg-muted rounded-lg p-3">
          <p className="text-xs text-muted-foreground caption mb-1">Max DD</p>
          <p className="text-base md:text-lg font-heading font-semibold text-error data-text">
            {strategy?.metrics?.maxDrawdown}%
          </p>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <Button
          variant="outline"
          size="sm"
          iconName={isExpanded ? 'ChevronUp' : 'ChevronDown'}
          iconPosition="right"
          onClick={() => setIsExpanded(!isExpanded)}
          fullWidth
        >
          {isExpanded ? 'Hide' : 'Show'} Parameters
        </Button>
        <Button
          variant="secondary"
          size="sm"
          iconName="BarChart3"
          iconPosition="left"
          onClick={() => onViewDetails(strategy?.id)}
          fullWidth
        >
          View Details
        </Button>
      </div>
      {isExpanded && (
        <div className="border-t border-border pt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                EMA Fast Period
              </label>
              <input
                type="number"
                value={parameters?.emaFast}
                onChange={(e) => handleParameterChange('emaFast', parseInt(e?.target?.value))}
                className="input-field w-full"
                min="5"
                max="50"
                disabled={!strategy?.enabled}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                EMA Slow Period
              </label>
              <input
                type="number"
                value={parameters?.emaSlow}
                onChange={(e) => handleParameterChange('emaSlow', parseInt(e?.target?.value))}
                className="input-field w-full"
                min="20"
                max="200"
                disabled={!strategy?.enabled}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                ATR Multiplier
              </label>
              <input
                type="number"
                step="0.1"
                value={parameters?.atrMultiplier}
                onChange={(e) => handleParameterChange('atrMultiplier', parseFloat(e?.target?.value))}
                className="input-field w-full"
                min="1"
                max="5"
                disabled={!strategy?.enabled}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Risk/Reward Ratio
              </label>
              <input
                type="number"
                step="0.1"
                value={parameters?.rrRatio}
                onChange={(e) => handleParameterChange('rrRatio', parseFloat(e?.target?.value))}
                className="input-field w-full"
                min="1"
                max="5"
                disabled={!strategy?.enabled}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Risk Per Trade: {parameters?.riskPerTrade}%
            </label>
            <input
              type="range"
              value={parameters?.riskPerTrade}
              onChange={(e) => handleParameterChange('riskPerTrade', parseFloat(e?.target?.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
              min="0.25"
              max="1"
              step="0.05"
              disabled={!strategy?.enabled}
            />
            <div className="flex justify-between text-xs text-muted-foreground caption mt-1">
              <span>0.25%</span>
              <span>1%</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Max Trades Per Session
              </label>
              <input
                type="number"
                value={parameters?.maxTradesPerSession}
                onChange={(e) => handleParameterChange('maxTradesPerSession', parseInt(e?.target?.value))}
                className="input-field w-full"
                min="1"
                max="20"
                disabled={!strategy?.enabled}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Daily Drawdown Limit (%)
              </label>
              <input
                type="number"
                step="0.5"
                value={parameters?.dailyDrawdownLimit}
                onChange={(e) => handleParameterChange('dailyDrawdownLimit', parseFloat(e?.target?.value))}
                className="input-field w-full"
                min="1"
                max="10"
                disabled={!strategy?.enabled}
              />
            </div>
          </div>

          {hasChanges && (
            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <Button
                variant="default"
                size="sm"
                iconName="Save"
                iconPosition="left"
                onClick={handleSaveParameters}
                fullWidth
              >
                Save Changes
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="RotateCcw"
                iconPosition="left"
                onClick={handleResetParameters}
                fullWidth
              >
                Reset
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default StrategyCard;