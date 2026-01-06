import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const MobileTabBar = () => {
  const location = useLocation();
  const [showAnalyticsSheet, setShowAnalyticsSheet] = useState(false);

  const primaryTabs = [
    {
      label: 'Dashboard',
      path: '/trading-dashboard',
      icon: 'LayoutDashboard'
    },
    {
      label: 'Live Trading',
      path: '/live-trading-interface',
      icon: 'TrendingUp'
    },
    {
      label: 'Strategies',
      path: '/strategy-control-center',
      icon: 'Cpu'
    },
    {
      label: 'Analytics',
      icon: 'BarChart3',
      action: 'analytics'
    }
  ];

  const analyticsOptions = [
    {
      label: 'Performance Analytics',
      path: '/performance-analytics',
      icon: 'LineChart'
    },
    {
      label: 'Trade Journal',
      path: '/trade-journal',
      icon: 'BookOpen'
    },
    {
      label: 'Backtesting',
      path: '/backtesting-laboratory',
      icon: 'FlaskConical'
    },
    {
      label: 'Risk Management',
      path: '/risk-management-hub',
      icon: 'Shield'
    },
    {
      label: 'Configuration',
      path: '/system-configuration',
      icon: 'Settings'
    }
  ];

  const isActiveRoute = (path) => {
    return location?.pathname === path;
  };

  const isAnalyticsActive = () => {
    return analyticsOptions?.some(option => location?.pathname === option?.path);
  };

  const handleTabClick = (tab) => {
    if (tab?.action === 'analytics') {
      setShowAnalyticsSheet(true);
    }
  };

  const handleSheetClose = () => {
    setShowAnalyticsSheet(false);
  };

  const handleOptionClick = () => {
    setShowAnalyticsSheet(false);
  };

  return (
    <>
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-card border-t border-border z-200">
        <div className="flex items-center justify-around h-full px-2">
          {primaryTabs?.map((tab, index) => {
            const isActive = tab?.path ? isActiveRoute(tab?.path) : isAnalyticsActive();
            return (
              <div key={index} className="flex-1">
                {tab?.path ? (
                  <Link
                    to={tab?.path}
                    className={`flex flex-col items-center justify-center h-full transition-smooth ${
                      isActive ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    <Icon
                      name={tab?.icon}
                      size={22}
                      color={isActive ? 'var(--color-primary)' : 'currentColor'}
                    />
                    <span className="text-xs mt-1 caption">{tab?.label}</span>
                  </Link>
                ) : (
                  <button
                    onClick={() => handleTabClick(tab)}
                    className={`flex flex-col items-center justify-center h-full w-full transition-smooth ${
                      isActive ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    <Icon
                      name={tab?.icon}
                      size={22}
                      color={isActive ? 'var(--color-primary)' : 'currentColor'}
                    />
                    <span className="text-xs mt-1 caption">{tab?.label}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </nav>
      {showAnalyticsSheet && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-background z-200"
            onClick={handleSheetClose}
          />
          <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card rounded-t-xl border-t border-border z-300 transition-smooth animate-slide-up">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-heading font-semibold text-foreground">
                  More Options
                </h3>
                <button
                  onClick={handleSheetClose}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted transition-smooth"
                >
                  <Icon name="X" size={20} color="var(--color-foreground)" />
                </button>
              </div>
              <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-custom">
                {analyticsOptions?.map((option, index) => {
                  const isActive = isActiveRoute(option?.path);
                  return (
                    <Link
                      key={index}
                      to={option?.path}
                      onClick={handleOptionClick}
                      className={`flex items-center h-12 px-4 rounded-lg transition-smooth ${
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'text-foreground hover:bg-muted'
                      }`}
                    >
                      <Icon
                        name={option?.icon}
                        size={20}
                        color={isActive ? 'var(--color-primary-foreground)' : 'currentColor'}
                      />
                      <span className="ml-3 text-sm font-medium">{option?.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default MobileTabBar;