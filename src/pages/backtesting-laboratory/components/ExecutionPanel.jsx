import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ExecutionPanel = ({ 
  isRunning, 
  progress, 
  onStart, 
  onPause, 
  onStop, 
  canStart,
  estimatedTime 
}) => {
  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
          <Icon name="Play" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
            Backtest Execution
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground caption">
            Run and monitor backtest progress
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {!isRunning && progress === 0 && (
          <div className="p-4 bg-muted/50 rounded-lg border border-border text-center">
            <Icon name="Zap" size={32} color="var(--color-muted-foreground)" className="mx-auto mb-2" />
            <p className="text-sm text-foreground font-medium mb-1">
              Ready to Start
            </p>
            <p className="text-xs text-muted-foreground caption">
              Configure your strategy and click Start Backtest
            </p>
            {estimatedTime && (
              <p className="text-xs text-muted-foreground caption mt-2">
                Estimated time: {estimatedTime}
              </p>
            )}
          </div>
        )}

        {(isRunning || progress > 0) && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground font-medium">
                Progress
              </span>
              <span className="text-sm text-primary font-semibold data-text">
                {progress}%
              </span>
            </div>

            <div className="relative h-3 bg-muted rounded-full overflow-hidden">
              <div 
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-primary/80 transition-all duration-300 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2 bg-muted/50 rounded-lg">
                <p className="text-muted-foreground caption mb-1">Trades Processed</p>
                <p className="text-foreground font-semibold data-text">
                  {Math.floor((progress / 100) * 1247)}
                </p>
              </div>
              <div className="p-2 bg-muted/50 rounded-lg">
                <p className="text-muted-foreground caption mb-1">Time Elapsed</p>
                <p className="text-foreground font-semibold data-text">
                  {Math.floor((progress / 100) * 45)}s
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2">
          {!isRunning ? (
            <Button
              variant="default"
              iconName="Play"
              iconPosition="left"
              onClick={onStart}
              disabled={!canStart}
              fullWidth
            >
              Start Backtest
            </Button>
          ) : (
            <>
              <Button
                variant="warning"
                iconName="Pause"
                iconPosition="left"
                onClick={onPause}
                fullWidth
              >
                Pause
              </Button>
              <Button
                variant="destructive"
                iconName="Square"
                iconPosition="left"
                onClick={onStop}
                fullWidth
              >
                Stop
              </Button>
            </>
          )}
        </div>

        {progress === 100 && (
          <div className="p-4 bg-success/10 border border-success/30 rounded-lg">
            <div className="flex items-start gap-2">
              <Icon name="CheckCircle" size={20} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-success font-semibold mb-1">
                  Backtest Completed
                </p>
                <p className="text-xs text-muted-foreground caption">
                  Results are ready for analysis. View detailed metrics below.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExecutionPanel;