import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SystemHealthMonitor = ({ healthData, onRunDiagnostics }) => {
  const getHealthColor = (status) => {
    switch (status) {
      case 'healthy':
        return 'text-success';
      case 'degraded':
        return 'text-warning';
      case 'unhealthy':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getHealthIcon = (status) => {
    switch (status) {
      case 'healthy':
        return 'CheckCircle2';
      case 'degraded':
        return 'AlertTriangle';
      case 'unhealthy':
        return 'XCircle';
      default:
        return 'Circle';
    }
  };

  const getHealthBg = (status) => {
    switch (status) {
      case 'healthy':
        return 'bg-success/20';
      case 'degraded':
        return 'bg-warning/20';
      case 'unhealthy':
        return 'bg-error/20';
      default:
        return 'bg-muted/20';
    }
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center">
            <Icon name="Activity" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
              System Health
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground caption">
              Monitor system components status
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onRunDiagnostics}
          iconName="Stethoscope"
          iconPosition="left"
        >
          <span className="hidden sm:inline">Run Diagnostics</span>
          <span className="sm:hidden">Diagnose</span>
        </Button>
      </div>
      <div className="space-y-3 md:space-y-4">
        {healthData?.map((component, index) => (
          <div
            key={index}
            className="p-3 md:p-4 bg-muted/30 rounded-lg border border-border"
          >
            <div className="flex items-start justify-between mb-2 md:mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg ${getHealthBg(component?.status)} flex items-center justify-center`}>
                  <Icon
                    name={getHealthIcon(component?.status)}
                    size={18}
                    color={`var(--color-${component?.status === 'healthy' ? 'success' : component?.status === 'degraded' ? 'warning' : 'error'})`}
                  />
                </div>
                <div>
                  <h4 className="text-sm md:text-base font-medium text-foreground">
                    {component?.name}
                  </h4>
                  <p className={`text-xs md:text-sm caption ${getHealthColor(component?.status)}`}>
                    {component?.status?.charAt(0)?.toUpperCase() + component?.status?.slice(1)}
                  </p>
                </div>
              </div>
              <span className="text-xs text-muted-foreground caption">
                {component?.lastCheck}
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
              {component?.metrics?.map((metric, metricIndex) => (
                <div key={metricIndex}>
                  <p className="text-xs caption text-muted-foreground mb-1">
                    {metric?.label}
                  </p>
                  <p className="text-sm md:text-base font-medium text-foreground data-text">
                    {metric?.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SystemHealthMonitor;