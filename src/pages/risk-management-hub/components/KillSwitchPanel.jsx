import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const KillSwitchPanel = ({ onActivate }) => {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [confirmChecked, setConfirmChecked] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const handleActivate = () => {
    if (!confirmChecked) return;
    
    setIsActive(true);
    onActivate();
    setShowConfirmation(false);
    setConfirmChecked(false);
    
    setTimeout(() => {
      setIsActive(false);
    }, 3000);
  };

  const autoTriggerConditions = [
    { condition: 'Daily drawdown limit reached', enabled: true },
    { condition: 'Maximum concurrent positions exceeded', enabled: true },
    { condition: 'Broker connection lost for >30 seconds', enabled: true },
    { condition: 'Margin call threshold reached', enabled: false },
    { condition: 'Unusual market volatility detected', enabled: true }
  ];

  return (
    <div className="card border-2 border-error/20">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 rounded-lg bg-error/10 flex items-center justify-center">
          <Icon name="AlertTriangle" size={24} color="var(--color-error)" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">Emergency Kill Switch</h2>
          <p className="text-sm text-muted-foreground caption">Immediately stop all trading activities</p>
        </div>
      </div>
      {!showConfirmation ? (
        <div className="space-y-6">
          <div className="p-4 bg-error/5 rounded-lg border border-error/20">
            <div className="flex items-start space-x-3">
              <Icon name="Info" size={20} color="var(--color-error)" className="mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground mb-2">Kill Switch Actions:</p>
                <ul className="text-sm text-muted-foreground space-y-1 caption">
                  <li>• Close all open positions at market price</li>
                  <li>• Cancel all pending orders</li>
                  <li>• Disable all trading strategies</li>
                  <li>• Disconnect from broker APIs</li>
                  <li>• Generate emergency report</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-base font-heading font-semibold text-foreground mb-3">Auto-Trigger Conditions</h3>
            <div className="space-y-2">
              {autoTriggerConditions?.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm text-foreground">{item?.condition}</span>
                  <div className={`px-2 py-1 rounded text-xs font-medium ${
                    item?.enabled ? 'bg-success/20 text-success' : 'bg-muted text-muted-foreground'
                  }`}>
                    {item?.enabled ? 'Enabled' : 'Disabled'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Button 
            variant="destructive" 
            fullWidth 
            iconName="Power" 
            iconPosition="left"
            onClick={() => setShowConfirmation(true)}
          >
            Activate Kill Switch
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="p-4 bg-error/10 rounded-lg border-2 border-error">
            <div className="flex items-start space-x-3">
              <Icon name="AlertTriangle" size={24} color="var(--color-error)" className="mt-0.5" />
              <div className="flex-1">
                <p className="text-base font-semibold text-error mb-2">Confirm Emergency Stop</p>
                <p className="text-sm text-foreground">
                  This action will immediately close all positions and stop all trading. This cannot be undone.
                </p>
              </div>
            </div>
          </div>

          <Checkbox
            label="I understand this will close all positions and stop trading"
            checked={confirmChecked}
            onChange={(e) => setConfirmChecked(e?.target?.checked)}
          />

          <div className="flex flex-col sm:flex-row gap-3">
            <Button 
              variant="outline" 
              fullWidth 
              onClick={() => {
                setShowConfirmation(false);
                setConfirmChecked(false);
              }}
            >
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              fullWidth 
              iconName="Power" 
              iconPosition="left"
              disabled={!confirmChecked}
              onClick={handleActivate}
            >
              Confirm & Activate
            </Button>
          </div>
        </div>
      )}
      {isActive && (
        <div className="mt-4 p-4 bg-error rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="CheckCircle" size={20} color="var(--color-error-foreground)" />
            <p className="text-sm font-medium text-error-foreground">Kill switch activated successfully</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default KillSwitchPanel;