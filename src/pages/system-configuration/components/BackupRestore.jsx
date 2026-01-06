import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BackupRestore = ({ backups, onBackup, onRestore, onExport }) => {
  const [selectedBackup, setSelectedBackup] = useState(null);
  const [showRestoreConfirm, setShowRestoreConfirm] = useState(false);

  const handleRestoreRequest = (backup) => {
    setSelectedBackup(backup);
    setShowRestoreConfirm(true);
  };

  const handleConfirmRestore = () => {
    onRestore(selectedBackup?.id);
    setShowRestoreConfirm(false);
    setSelectedBackup(null);
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-success/20 flex items-center justify-center">
            <Icon name="Database" size={20} color="var(--color-success)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
              Backup & Restore
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground caption">
              Manage configuration backups
            </p>
          </div>
        </div>
        <Button
          variant="default"
          size="sm"
          onClick={onBackup}
          iconName="Download"
          iconPosition="left"
        >
          <span className="hidden sm:inline">Create Backup</span>
          <span className="sm:hidden">Backup</span>
        </Button>
      </div>
      <div className="space-y-3">
        {backups?.map((backup, index) => (
          <div
            key={index}
            className="p-3 md:p-4 bg-muted/30 rounded-lg border border-border hover:border-primary/50 transition-smooth"
          >
            <div className="flex items-start justify-between mb-2 md:mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Icon name="Archive" size={18} color="var(--color-primary)" />
                </div>
                <div>
                  <h4 className="text-sm md:text-base font-medium text-foreground">
                    {backup?.name}
                  </h4>
                  <p className="text-xs md:text-sm text-muted-foreground caption">
                    {backup?.date} • {backup?.size}
                  </p>
                </div>
              </div>
              <span className="px-2 py-1 bg-primary/20 text-primary text-xs font-medium rounded caption">
                v{backup?.version}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleRestoreRequest(backup)}
                iconName="RotateCcw"
                iconPosition="left"
                fullWidth
                className="sm:flex-1"
              >
                Restore
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onExport(backup?.id)}
                iconName="Download"
                iconPosition="left"
                fullWidth
                className="sm:flex-1"
              >
                Export
              </Button>
            </div>
          </div>
        ))}
      </div>
      {showRestoreConfirm && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-300 flex items-center justify-center p-4">
          <div className="card max-w-md w-full">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-warning/20 flex items-center justify-center">
                <Icon name="AlertTriangle" size={24} color="var(--color-warning)" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground">
                Restore Configuration?
              </h3>
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              You are about to restore configuration from:
            </p>
            <div className="p-3 bg-muted/50 rounded-lg mb-6">
              <p className="text-sm font-medium text-foreground">{selectedBackup?.name}</p>
              <p className="text-xs text-muted-foreground caption mt-1">
                {selectedBackup?.date} • Version {selectedBackup?.version}
              </p>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              This will overwrite your current configuration. This action cannot be undone.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="warning"
                onClick={handleConfirmRestore}
                iconName="RotateCcw"
                iconPosition="left"
                fullWidth
                className="sm:flex-1"
              >
                Confirm Restore
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setShowRestoreConfirm(false);
                  setSelectedBackup(null);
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

export default BackupRestore;