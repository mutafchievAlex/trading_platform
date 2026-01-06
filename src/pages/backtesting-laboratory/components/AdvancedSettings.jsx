import React from 'react';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const AdvancedSettings = ({ settings, onSettingChange }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
          <Icon name="Sliders" size={20} color="var(--color-secondary)" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
            Advanced Settings
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground caption">
            Simulation and analysis options
          </p>
        </div>
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Initial Capital (USD)"
            type="number"
            placeholder="10000"
            value={settings?.initialCapital}
            onChange={(e) => onSettingChange('initialCapital', e?.target?.value)}
            description="Starting account balance"
            min="1000"
            step="1000"
            required
          />

          <Input
            label="Commission per Trade (USD)"
            type="number"
            placeholder="7.00"
            value={settings?.commission}
            onChange={(e) => onSettingChange('commission', e?.target?.value)}
            description="Broker commission cost"
            min="0"
            step="0.01"
          />

          <Input
            label="Slippage (pips)"
            type="number"
            placeholder="2"
            value={settings?.slippage}
            onChange={(e) => onSettingChange('slippage', e?.target?.value)}
            description="Expected slippage per trade"
            min="0"
            max="10"
            step="0.1"
          />

          <Input
            label="Spread (pips)"
            type="number"
            placeholder="3"
            value={settings?.spread}
            onChange={(e) => onSettingChange('spread', e?.target?.value)}
            description="Average bid-ask spread"
            min="0"
            max="20"
            step="0.1"
          />
        </div>

        <div className="space-y-3 pt-2">
          <Checkbox
            label="Enable Walk-Forward Analysis"
            description="Test strategy on rolling time windows"
            checked={settings?.walkForward}
            onChange={(e) => onSettingChange('walkForward', e?.target?.checked)}
          />

          <Checkbox
            label="Enable Monte Carlo Simulation"
            description="Run 1000 randomized trade sequences"
            checked={settings?.monteCarlo}
            onChange={(e) => onSettingChange('monteCarlo', e?.target?.checked)}
          />

          <Checkbox
            label="Include Trading Sessions Filter"
            description="Only trade during specified market sessions"
            checked={settings?.sessionFilter}
            onChange={(e) => onSettingChange('sessionFilter', e?.target?.checked)}
          />

          <Checkbox
            label="Enable News Filter"
            description="Avoid trading during high-impact news events"
            checked={settings?.newsFilter}
            onChange={(e) => onSettingChange('newsFilter', e?.target?.checked)}
          />
        </div>
      </div>
    </div>
  );
};

export default AdvancedSettings;