import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmergencyControls = ({ onKillSwitch, onSuspendStrategies, onCloseAll }) => {
  const [showKillConfirm, setShowKillConfirm] = useState(false);
  const [showCloseAllConfirm, setShowCloseAllConfirm] = useState(false);

  const handleKillSwitch = () => {
    onKillSwitch();
    setShowKillConfirm(false);
  };

  const handleCloseAll = () => {
    onCloseAll();
    setShowCloseAllConfirm(false);
  };

  return (
    <div className="bg-card border border-error rounded-lg p-4 md:p-5 lg:p-6">
      <div className="flex items-center gap-3 mb-4 md:mb-5 lg:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-error/20 flex items-center justify-center">
          <Icon name="AlertTriangle" size={20} color="var(--color-error)" />
        </div>
        <div>
          <h3 className="text-base md:text-lg lg:text-xl font-heading font-semibold text-foreground">
            Emergency Controls
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground caption">
            Critical trading operations
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="bg-error/10 rounded-lg p-3 md:p-4">
          <div className="flex items-start gap-3 mb-3">
            <Icon name="Power" size={20} color="var(--color-error)" />
            <div className="flex-1">
              <h4 className="text-sm font-heading font-semibold text-foreground mb-1">
                Kill Switch
              </h4>
              <p className="text-xs text-muted-foreground caption">
                Immediately close all positions and cancel all pending orders. Use only in emergency situations.
              </p>
            </div>
          </div>
          {!showKillConfirm ? (
            <Button
              variant="destructive"
              size="sm"
              iconName="Power"
              iconPosition="left"
              onClick={() => setShowKillConfirm(true)}
              fullWidth
            >
              Activate Kill Switch
            </Button>
          ) : (
            <div className="space-y-2">
              <p className="text-xs font-medium text-error caption">
                Are you sure? This action cannot be undone.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowKillConfirm(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleKillSwitch}
                >
                  Confirm
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-warning/10 rounded-lg p-3 md:p-4">
          <div className="flex items-start gap-3 mb-3">
            <Icon name="Pause" size={20} color="var(--color-warning)" />
            <div className="flex-1">
              <h4 className="text-sm font-heading font-semibold text-foreground mb-1">
                Suspend Strategies
              </h4>
              <p className="text-xs text-muted-foreground caption">
                Temporarily disable all automated trading strategies without closing positions.
              </p>
            </div>
          </div>
          <Button
            variant="warning"
            size="sm"
            iconName="Pause"
            iconPosition="left"
            onClick={onSuspendStrategies}
            fullWidth
          >
            Suspend All Strategies
          </Button>
        </div>

        <div className="bg-primary/10 rounded-lg p-3 md:p-4">
          <div className="flex items-start gap-3 mb-3">
            <Icon name="XCircle" size={20} color="var(--color-primary)" />
            <div className="flex-1">
              <h4 className="text-sm font-heading font-semibold text-foreground mb-1">
                Close All Positions
              </h4>
              <p className="text-xs text-muted-foreground caption">
                Close all open positions at market price while keeping strategies active.
              </p>
            </div>
          </div>
          {!showCloseAllConfirm ? (
            <Button
              variant="outline"
              size="sm"
              iconName="XCircle"
              iconPosition="left"
              onClick={() => setShowCloseAllConfirm(true)}
              fullWidth
            >
              Close All Positions
            </Button>
          ) : (
            <div className="space-y-2">
              <p className="text-xs font-medium text-primary caption">
                Close all {3} open positions?
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCloseAllConfirm(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleCloseAll}
                >
                  Confirm
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmergencyControls;