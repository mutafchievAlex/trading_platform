import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const RiskConfigurationPanel = ({ onSave }) => {
  const [config, setConfig] = useState({
    riskPerTrade: 0.5,
    dailyDrawdownLimit: 2.0,
    maxConcurrentPositions: 3,
    maxTradesPerSession: 5,
    maxTradesPerDay: 15,
    slippageTolerance: 2.0,
    spreadTolerance: 3.0
  });

  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setConfig(prev => ({ ...prev, [field]: parseFloat(value) || 0 }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validateConfig = () => {
    const newErrors = {};
    
    if (config?.riskPerTrade < 0.25 || config?.riskPerTrade > 1.0) {
      newErrors.riskPerTrade = 'Risk per trade must be between 0.25% and 1.0%';
    }
    
    if (config?.dailyDrawdownLimit < 1.0 || config?.dailyDrawdownLimit > 5.0) {
      newErrors.dailyDrawdownLimit = 'Daily drawdown limit must be between 1.0% and 5.0%';
    }
    
    if (config?.maxConcurrentPositions < 1 || config?.maxConcurrentPositions > 10) {
      newErrors.maxConcurrentPositions = 'Max concurrent positions must be between 1 and 10';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSave = () => {
    if (validateConfig()) {
      onSave(config);
    }
  };

  return (
    <div className="card">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name="Settings" size={20} color="var(--color-primary)" />
        </div>
        <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">Risk Configuration</h2>
      </div>
      <div className="space-y-6">
        <div>
          <Input
            label="Risk Per Trade (%)"
            type="number"
            value={config?.riskPerTrade}
            onChange={(e) => handleChange('riskPerTrade', e?.target?.value)}
            error={errors?.riskPerTrade}
            description="Percentage of account balance to risk per trade (0.25% - 1.0%)"
            min="0.25"
            max="1.0"
            step="0.05"
          />
          <div className="mt-2">
            <input
              type="range"
              min="0.25"
              max="1.0"
              step="0.05"
              value={config?.riskPerTrade}
              onChange={(e) => handleChange('riskPerTrade', e?.target?.value)}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        <div>
          <Input
            label="Daily Drawdown Limit (%)"
            type="number"
            value={config?.dailyDrawdownLimit}
            onChange={(e) => handleChange('dailyDrawdownLimit', e?.target?.value)}
            error={errors?.dailyDrawdownLimit}
            description="Maximum allowed daily loss (1.0% - 5.0%)"
            min="1.0"
            max="5.0"
            step="0.1"
          />
          <div className="mt-2">
            <input
              type="range"
              min="1.0"
              max="5.0"
              step="0.1"
              value={config?.dailyDrawdownLimit}
              onChange={(e) => handleChange('dailyDrawdownLimit', e?.target?.value)}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        <Input
          label="Max Concurrent Positions"
          type="number"
          value={config?.maxConcurrentPositions}
          onChange={(e) => handleChange('maxConcurrentPositions', e?.target?.value)}
          error={errors?.maxConcurrentPositions}
          description="Maximum number of open positions at once (1-10)"
          min="1"
          max="10"
        />

        <Input
          label="Max Trades Per Session"
          type="number"
          value={config?.maxTradesPerSession}
          onChange={(e) => handleChange('maxTradesPerSession', e?.target?.value)}
          description="Maximum trades allowed per trading session"
          min="1"
          max="20"
        />

        <Input
          label="Max Trades Per Day"
          type="number"
          value={config?.maxTradesPerDay}
          onChange={(e) => handleChange('maxTradesPerDay', e?.target?.value)}
          description="Maximum trades allowed per day"
          min="1"
          max="50"
        />

        <Input
          label="Slippage Tolerance (pips)"
          type="number"
          value={config?.slippageTolerance}
          onChange={(e) => handleChange('slippageTolerance', e?.target?.value)}
          description="Maximum acceptable slippage in pips"
          min="0"
          max="10"
          step="0.5"
        />

        <Input
          label="Spread Tolerance (pips)"
          type="number"
          value={config?.spreadTolerance}
          onChange={(e) => handleChange('spreadTolerance', e?.target?.value)}
          description="Maximum acceptable spread in pips"
          min="0"
          max="10"
          step="0.5"
        />

        <Button 
          variant="default" 
          fullWidth 
          iconName="Save" 
          iconPosition="left"
          onClick={handleSave}
        >
          Save Configuration
        </Button>
      </div>
    </div>
  );
};

export default RiskConfigurationPanel;