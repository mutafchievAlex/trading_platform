import React, { useState } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const AdvancedAnalytics = ({ monteCarloData, walkForwardData, rollingMetrics }) => {
  const [activeTab, setActiveTab] = useState('monteCarlo');

  const tabs = [
    { id: 'monteCarlo', label: 'Monte Carlo', icon: 'Dices' },
    { id: 'walkForward', label: 'Walk-Forward', icon: 'TrendingUp' },
    { id: 'rolling', label: 'Rolling Metrics', icon: 'Activity' }
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 elevation-3">
          <p className="text-sm font-medium text-foreground mb-1">
            Simulation #{payload?.[0]?.payload?.simulation}
          </p>
          <p className="text-sm text-success">
            Final Equity: ${payload?.[0]?.payload?.finalEquity?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-sm text-error">
            Max DD: {payload?.[0]?.payload?.maxDD?.toFixed(2)}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
            Advanced Analytics
          </h2>
          <p className="text-sm text-muted-foreground mt-1 caption">
            Statistical analysis and simulation results
          </p>
        </div>

        <div className="flex items-center gap-2 bg-muted rounded-lg p-1 overflow-x-auto scrollbar-custom">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center gap-2 px-4 h-9 rounded-md text-sm font-medium transition-smooth whitespace-nowrap ${
                activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} color="currentColor" />
              {tab?.label}
            </button>
          ))}
        </div>
      </div>
      {activeTab === 'monteCarlo' && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground caption mb-1">Simulations Run</p>
              <p className="text-2xl font-heading font-bold text-foreground data-text">
                {monteCarloData?.simulationsRun}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground caption mb-1">Confidence Level</p>
              <p className="text-2xl font-heading font-bold text-primary data-text">
                {monteCarloData?.confidenceLevel}%
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground caption mb-1">Profitable Outcomes</p>
              <p className="text-2xl font-heading font-bold text-success data-text">
                {monteCarloData?.profitableOutcomes}%
              </p>
            </div>
          </div>

          <div className="w-full h-80 md:h-96" aria-label="Monte Carlo simulation scatter plot">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis
                  type="number"
                  dataKey="finalEquity"
                  name="Final Equity"
                  stroke="var(--color-muted-foreground)"
                  style={{ fontSize: '12px' }}
                  label={{ value: 'Final Equity ($)', position: 'insideBottom', offset: -10, fill: 'var(--color-muted-foreground)', fontSize: 12 }}
                />
                <YAxis
                  type="number"
                  dataKey="maxDD"
                  name="Max Drawdown"
                  stroke="var(--color-muted-foreground)"
                  style={{ fontSize: '12px' }}
                  label={{ value: 'Max Drawdown (%)', angle: -90, position: 'insideLeft', fill: 'var(--color-muted-foreground)', fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
                <Scatter name="Simulations" data={monteCarloData?.results} fill="var(--color-primary)">
                  {monteCarloData?.results?.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry?.finalEquity > monteCarloData?.initialBalance ? 'var(--color-success)' : 'var(--color-error)'}
                      opacity={0.6}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
            <div>
              <p className="text-xs text-muted-foreground caption mb-1">Best Case</p>
              <p className="text-lg font-semibold text-success data-text">
                ${monteCarloData?.bestCase?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground caption mb-1">Worst Case</p>
              <p className="text-lg font-semibold text-error data-text">
                ${monteCarloData?.worstCase?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground caption mb-1">Median</p>
              <p className="text-lg font-semibold text-foreground data-text">
                ${monteCarloData?.median?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground caption mb-1">Std Deviation</p>
              <p className="text-lg font-semibold text-foreground data-text">
                ${monteCarloData?.stdDeviation?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </div>
      )}
      {activeTab === 'walkForward' && (
        <div>
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-foreground">Walk-Forward Analysis Summary</p>
                <p className="text-xs text-muted-foreground mt-1 caption">
                  {walkForwardData?.periods} periods analyzed with {walkForwardData?.windowSize} day windows
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="CheckCircle2" size={20} color="var(--color-success)" />
                <span className="text-sm font-medium text-success">
                  {walkForwardData?.passedPeriods}/{walkForwardData?.periods} Passed
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {walkForwardData?.results?.map((period, index) => (
                <div key={index} className="p-4 rounded-lg border border-border hover:bg-muted/50 transition-smooth">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm font-medium text-foreground">Period {index + 1}</span>
                        <span className="text-xs text-muted-foreground caption">{period?.dateRange}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4">
                        <div>
                          <span className="text-xs text-muted-foreground caption">In-Sample</span>
                          <p className="text-sm font-medium text-foreground data-text">{period?.inSample}%</p>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground caption">Out-Sample</span>
                          <p className="text-sm font-medium text-foreground data-text">{period?.outSample}%</p>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground caption">Efficiency</span>
                          <p className="text-sm font-medium text-foreground data-text">{period?.efficiency}%</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {period?.passed ? (
                        <>
                          <Icon name="CheckCircle2" size={20} color="var(--color-success)" />
                          <span className="text-sm font-medium text-success">Passed</span>
                        </>
                      ) : (
                        <>
                          <Icon name="XCircle" size={20} color="var(--color-error)" />
                          <span className="text-sm font-medium text-error">Failed</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-border">
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground caption mb-1">Avg Efficiency</p>
              <p className="text-2xl font-heading font-bold text-foreground data-text">
                {walkForwardData?.avgEfficiency}%
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground caption mb-1">Consistency Score</p>
              <p className="text-2xl font-heading font-bold text-primary data-text">
                {walkForwardData?.consistencyScore}/10
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground caption mb-1">Robustness</p>
              <p className="text-2xl font-heading font-bold text-success data-text">
                {walkForwardData?.robustness}
              </p>
            </div>
          </div>
        </div>
      )}
      {activeTab === 'rolling' && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-foreground">30-Day Rolling Metrics</h3>
                <Icon name="Calendar" size={18} color="var(--color-primary)" />
              </div>
              <div className="space-y-3">
                {rollingMetrics?.thirtyDay?.map((metric, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground caption">{metric?.label}</span>
                    <span className={`text-sm font-medium data-text ${
                      metric?.trend === 'up' ? 'text-success' : metric?.trend === 'down' ? 'text-error' : 'text-foreground'
                    }`}>
                      {metric?.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-foreground">90-Day Rolling Metrics</h3>
                <Icon name="Calendar" size={18} color="var(--color-accent)" />
              </div>
              <div className="space-y-3">
                {rollingMetrics?.ninetyDay?.map((metric, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground caption">{metric?.label}</span>
                    <span className={`text-sm font-medium data-text ${
                      metric?.trend === 'up' ? 'text-success' : metric?.trend === 'down' ? 'text-error' : 'text-foreground'
                    }`}>
                      {metric?.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
            <div className="flex items-start gap-3">
              <Icon name="Info" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground mb-1">
                  Statistical Significance
                </p>
                <p className="text-sm text-muted-foreground caption">
                  Rolling metrics show consistent performance across different time windows with 95% confidence level. The strategy demonstrates robust behavior under varying market conditions with minimal performance degradation over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvancedAnalytics;