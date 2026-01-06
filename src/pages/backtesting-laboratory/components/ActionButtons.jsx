import React from 'react';
import Button from '../../../components/ui/Button';

const ActionButtons = ({ onViewDetails, onExport, onReset, hasResults }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6">
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="default"
          iconName="BarChart3"
          iconPosition="left"
          onClick={onViewDetails}
          disabled={!hasResults}
          fullWidth
        >
          View Detailed Analysis
        </Button>

        <Button
          variant="outline"
          iconName="Download"
          iconPosition="left"
          onClick={onExport}
          disabled={!hasResults}
          fullWidth
        >
          Export Results
        </Button>

        <Button
          variant="secondary"
          iconName="RotateCcw"
          iconPosition="left"
          onClick={onReset}
          fullWidth
        >
          New Backtest
        </Button>
      </div>
    </div>
  );
};

export default ActionButtons;