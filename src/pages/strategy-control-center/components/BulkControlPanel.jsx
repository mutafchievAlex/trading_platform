import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkControlPanel = ({ strategies, onDisableAll, onEnableSelected, onScheduleSession }) => {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState('asia');

  const activeStrategiesCount = strategies?.filter(s => s?.enabled)?.length;
  const totalStrategiesCount = strategies?.length;

  const handleDisableAll = () => {
    setShowConfirmModal(true);
  };

  const confirmDisableAll = () => {
    onDisableAll();
    setShowConfirmModal(false);
  };

  const handleScheduleSession = () => {
    onScheduleSession(selectedSession);
    setShowScheduleModal(false);
  };

  const sessions = [
    { id: 'asia', name: 'Asia Session', time: '00:00 - 09:00 UTC', icon: 'Sunrise' },
    { id: 'london', name: 'London Session', time: '08:00 - 17:00 UTC', icon: 'Sun' },
    { id: 'newyork', name: 'New York Session', time: '13:00 - 22:00 UTC', icon: 'Sunset' }
  ];

  return (
    <>
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
              Bulk Controls
            </h3>
            <p className="text-sm text-muted-foreground">
              {activeStrategiesCount} of {totalStrategiesCount} strategies active
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
              <Icon name="Settings" size={24} color="var(--color-primary)" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <Button
            variant="destructive"
            size="default"
            iconName="Power"
            iconPosition="left"
            onClick={handleDisableAll}
            disabled={activeStrategiesCount === 0}
            fullWidth
          >
            Disable All
          </Button>
          <Button
            variant="outline"
            size="default"
            iconName="PlayCircle"
            iconPosition="left"
            onClick={() => onEnableSelected()}
            fullWidth
          >
            Enable Selected
          </Button>
          <Button
            variant="secondary"
            size="default"
            iconName="Calendar"
            iconPosition="left"
            onClick={() => setShowScheduleModal(true)}
            fullWidth
          >
            Schedule Session
          </Button>
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">System Status</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span className="text-success font-medium">All Systems Operational</span>
            </div>
          </div>
        </div>
      </div>
      {showConfirmModal && (
        <>
          <div
            className="fixed inset-0 bg-background z-200"
            onClick={() => setShowConfirmModal(false)}
          />
          <div className="fixed inset-0 flex items-center justify-center z-300 p-4">
            <div className="card max-w-md w-full">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-error/20 flex items-center justify-center flex-shrink-0">
                  <Icon name="AlertTriangle" size={24} color="var(--color-error)" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                    Disable All Strategies?
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    This will immediately disable all {activeStrategiesCount} active strategies and stop all automated trading. This action cannot be undone.
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  variant="destructive"
                  size="default"
                  onClick={confirmDisableAll}
                  fullWidth
                >
                  Disable All Strategies
                </Button>
                <Button
                  variant="outline"
                  size="default"
                  onClick={() => setShowConfirmModal(false)}
                  fullWidth
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
      {showScheduleModal && (
        <>
          <div
            className="fixed inset-0 bg-background z-200"
            onClick={() => setShowScheduleModal(false)}
          />
          <div className="fixed inset-0 flex items-center justify-center z-300 p-4">
            <div className="card max-w-md w-full">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-heading font-semibold text-foreground">
                  Schedule Trading Session
                </h3>
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted transition-smooth"
                >
                  <Icon name="X" size={20} color="var(--color-foreground)" />
                </button>
              </div>
              <div className="space-y-3 mb-4">
                {sessions?.map((session) => (
                  <button
                    key={session?.id}
                    onClick={() => setSelectedSession(session?.id)}
                    className={`w-full flex items-center gap-3 p-4 rounded-lg border transition-smooth ${
                      selectedSession === session?.id
                        ? 'border-primary bg-primary/10' :'border-border hover:bg-muted'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      selectedSession === session?.id ? 'bg-primary/20' : 'bg-muted'
                    }`}>
                      <Icon
                        name={session?.icon}
                        size={20}
                        color={selectedSession === session?.id ? 'var(--color-primary)' : 'var(--color-muted-foreground)'}
                      />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium text-foreground">{session?.name}</p>
                      <p className="text-xs text-muted-foreground caption">{session?.time}</p>
                    </div>
                    {selectedSession === session?.id && (
                      <Icon name="Check" size={20} color="var(--color-primary)" />
                    )}
                  </button>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  variant="default"
                  size="default"
                  onClick={handleScheduleSession}
                  fullWidth
                >
                  Apply Schedule
                </Button>
                <Button
                  variant="outline"
                  size="default"
                  onClick={() => setShowScheduleModal(false)}
                  fullWidth
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default BulkControlPanel;