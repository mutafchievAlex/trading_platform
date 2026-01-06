import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EnvironmentSwitcher = ({ currentEnvironment, onSwitch }) => {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [targetEnvironment, setTargetEnvironment] = useState(null);

  const environments = [
    {
      id: 'demo',
      name: 'Demo Trading',
      description: 'Practice trading with virtual funds',
      icon: 'TestTube2',
      color: 'var(--color-primary)',
      bgColor: 'bg-primary/20'
    },
    {
      id: 'live',
      name: 'Live Trading',
      description: 'Real money trading environment',
      icon: 'Zap',
      color: 'var(--color-warning)',
      bgColor: 'bg-warning/20'
    }
  ];

  const handleSwitchRequest = (envId) => {
    if (envId === 'live') {
      setTargetEnvironment(envId);
      setShowConfirmation(true);
    } else {
      onSwitch(envId);
    }
  };

  const handleConfirmSwitch = () => {
    onSwitch(targetEnvironment);
    setShowConfirmation(false);
    setTargetEnvironment(null);
  };

  return (
    <div className="card">
      <div className="flex items-center space-x-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-accent/20 flex items-center justify-center">
          <Icon name="RefreshCw" size={20} color="var(--color-accent)" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
            Trading Environment
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground caption">
            Switch between demo and live trading modes
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {environments?.map((env) => {
          const isActive = currentEnvironment === env.id;
          return (
            <button
              key={env.id}
              onClick={() => handleSwitchRequest(env.id)}
              disabled={isActive}
              className={`p-4 md:p-6 rounded-lg border-2 transition-smooth text-left ${
                isActive
                  ? 'border-primary bg-primary/10' :'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg ${env.bgColor} flex items-center justify-center`}>
                  <Icon name={env.icon} size={20} color={env.color} />
                </div>
                {isActive && (
                  <div className="px-2 py-1 bg-success/20 rounded caption">
                    <span className="text-xs font-medium text-success">Active</span>
                  </div>
                )}
              </div>
              <h4 className="text-sm md:text-base font-heading font-semibold text-foreground mb-1 md:mb-2">
                {env.name}
              </h4>
              <p className="text-xs md:text-sm text-muted-foreground caption">
                {env.description}
              </p>
            </button>
          );
        })}
      </div>
      {showConfirmation && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-300 flex items-center justify-center p-4">
          <div className="card max-w-md w-full">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-warning/20 flex items-center justify-center">
                <Icon name="AlertTriangle" size={24} color="var(--color-warning)" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground">
                Switch to Live Trading?
              </h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              You are about to switch to live trading mode. This will use real money for all trades. Please ensure all configurations are correct before proceeding.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="warning"
                onClick={handleConfirmSwitch}
                iconName="Zap"
                iconPosition="left"
                fullWidth
                className="sm:flex-1"
              >
                Confirm Switch
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setShowConfirmation(false);
                  setTargetEnvironment(null);
                }}
                fullWidth
                className="sm:flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnvironmentSwitcher;