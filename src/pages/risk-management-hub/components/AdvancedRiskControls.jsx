import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const AdvancedRiskControls = () => {
  const [volatilityScaling, setVolatilityScaling] = useState(true);
  const [correlationLimits, setCorrelationLimits] = useState(true);
  const [timeBasedScaling, setTimeBasedScaling] = useState(false);
  
  const [volatilityMethod, setVolatilityMethod] = useState('atr');
  const [correlationThreshold, setCorrelationThreshold] = useState(0.7);
  const [sessionScaling, setSessionScaling] = useState({
    asia: 0.5,
    london: 1.0,
    ny: 0.8
  });

  const volatilityOptions = [
    { value: 'atr', label: 'ATR-Based Scaling' },
    { value: 'stddev', label: 'Standard Deviation' },
    { value: 'historical', label: 'Historical Volatility' }
  ];

  const handleSessionChange = (session, value) => {
    setSessionScaling(prev => ({
      ...prev,
      [session]: parseFloat(value) || 0
    }));
  };

  return (
    <div className="card">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name="Sliders" size={20} color="var(--color-primary)" />
        </div>
        <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">Advanced Risk Controls</h2>
      </div>
      <div className="space-y-6">
        <div className="p-4 bg-muted/50 rounded-lg">
          <Checkbox
            label="Volatility-Based Position Sizing"
            description="Automatically adjust position sizes based on market volatility"
            checked={volatilityScaling}
            onChange={(e) => setVolatilityScaling(e?.target?.checked)}
          />
          
          {volatilityScaling && (
            <div className="mt-4 pl-6 space-y-4">
              <Select
                label="Volatility Calculation Method"
                options={volatilityOptions}
                value={volatilityMethod}
                onChange={setVolatilityMethod}
              />
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-background rounded-lg">
                  <p className="text-xs text-muted-foreground caption mb-1">Low Volatility</p>
                  <p className="text-sm font-medium text-foreground">1.5x position size</p>
                </div>
                <div className="p-3 bg-background rounded-lg">
                  <p className="text-xs text-muted-foreground caption mb-1">Normal Volatility</p>
                  <p className="text-sm font-medium text-foreground">1.0x position size</p>
                </div>
                <div className="p-3 bg-background rounded-lg">
                  <p className="text-xs text-muted-foreground caption mb-1">High Volatility</p>
                  <p className="text-sm font-medium text-foreground">0.5x position size</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-muted/50 rounded-lg">
          <Checkbox
            label="Correlation-Based Limits"
            description="Prevent opening highly correlated positions"
            checked={correlationLimits}
            onChange={(e) => setCorrelationLimits(e?.target?.checked)}
          />
          
          {correlationLimits && (
            <div className="mt-4 pl-6">
              <Input
                label="Maximum Correlation Threshold"
                type="number"
                value={correlationThreshold}
                onChange={(e) => setCorrelationThreshold(parseFloat(e?.target?.value))}
                description="Block new positions with correlation above this value (0.0 - 1.0)"
                min="0"
                max="1"
                step="0.05"
              />
              <div className="mt-2">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={correlationThreshold}
                  onChange={(e) => setCorrelationThreshold(parseFloat(e?.target?.value))}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-muted/50 rounded-lg">
          <Checkbox
            label="Time-Based Risk Scaling"
            description="Adjust risk based on trading session characteristics"
            checked={timeBasedScaling}
            onChange={(e) => setTimeBasedScaling(e?.target?.checked)}
          />
          
          {timeBasedScaling && (
            <div className="mt-4 pl-6 space-y-4">
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Asia Session Multiplier
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="0"
                      max="1.5"
                      step="0.1"
                      value={sessionScaling?.asia}
                      onChange={(e) => handleSessionChange('asia', e?.target?.value)}
                      className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-sm font-medium text-foreground data-text w-12 text-right">
                      {sessionScaling?.asia?.toFixed(1)}x
                    </span>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    London Session Multiplier
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="0"
                      max="1.5"
                      step="0.1"
                      value={sessionScaling?.london}
                      onChange={(e) => handleSessionChange('london', e?.target?.value)}
                      className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-sm font-medium text-foreground data-text w-12 text-right">
                      {sessionScaling?.london?.toFixed(1)}x
                    </span>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    New York Session Multiplier
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="0"
                      max="1.5"
                      step="0.1"
                      value={sessionScaling?.ny}
                      onChange={(e) => handleSessionChange('ny', e?.target?.value)}
                      className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-sm font-medium text-foreground data-text w-12 text-right">
                      {sessionScaling?.ny?.toFixed(1)}x
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <Button 
          variant="default" 
          fullWidth 
          iconName="Save" 
          iconPosition="left"
        >
          Apply Advanced Settings
        </Button>
      </div>
    </div>
  );
};

export default AdvancedRiskControls;