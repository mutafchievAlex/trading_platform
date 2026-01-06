import React from 'react';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const ParameterConfiguration = ({ parameters, onParameterChange, errors }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
          <Icon name="Settings" size={20} color="var(--color-accent)" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
            Strategy Parameters
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground caption">
            Configure strategy-specific settings
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="EMA Fast Period"
          type="number"
          placeholder="20"
          value={parameters?.emaFast}
          onChange={(e) => onParameterChange('emaFast', e?.target?.value)}
          error={errors?.emaFast}
          description="Short-term EMA length"
          min="5"
          max="50"
          required
        />

        <Input
          label="EMA Slow Period"
          type="number"
          placeholder="50"
          value={parameters?.emaSlow}
          onChange={(e) => onParameterChange('emaSlow', e?.target?.value)}
          error={errors?.emaSlow}
          description="Long-term EMA length"
          min="20"
          max="200"
          required
        />

        <Input
          label="ATR Multiplier"
          type="number"
          placeholder="2.0"
          value={parameters?.atrMultiplier}
          onChange={(e) => onParameterChange('atrMultiplier', e?.target?.value)}
          error={errors?.atrMultiplier}
          description="Stop loss ATR multiplier"
          min="1"
          max="5"
          step="0.1"
          required
        />

        <Input
          label="Risk/Reward Ratio"
          type="number"
          placeholder="2.0"
          value={parameters?.rrRatio}
          onChange={(e) => onParameterChange('rrRatio', e?.target?.value)}
          error={errors?.rrRatio}
          description="Minimum RR ratio"
          min="1"
          max="5"
          step="0.1"
          required
        />

        <Input
          label="RSI Period"
          type="number"
          placeholder="14"
          value={parameters?.rsiPeriod}
          onChange={(e) => onParameterChange('rsiPeriod', e?.target?.value)}
          error={errors?.rsiPeriod}
          description="RSI calculation period"
          min="5"
          max="30"
        />

        <Input
          label="RSI Overbought"
          type="number"
          placeholder="70"
          value={parameters?.rsiOverbought}
          onChange={(e) => onParameterChange('rsiOverbought', e?.target?.value)}
          error={errors?.rsiOverbought}
          description="RSI overbought level"
          min="60"
          max="90"
        />
      </div>
    </div>
  );
};

export default ParameterConfiguration;