import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Sidebar = ({ isCollapsed = false, onToggleCollapse }) => {
  const location = useLocation();
  const [analyticsExpanded, setAnalyticsExpanded] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/trading-dashboard',
      icon: 'LayoutDashboard'
    },
    {
      label: 'Live Trading',
      path: '/live-trading-interface',
      icon: 'TrendingUp',
      badge: 'LIVE'
    },
    {
      label: 'Strategies',
      path: '/strategy-control-center',
      icon: 'Cpu'
    },
    {
      label: 'Backtesting',
      path: '/backtesting-laboratory',
      icon: 'FlaskConical'
    },
    {
      label: 'Analytics',
      icon: 'BarChart3',
      submenu: [
        {
          label: 'Performance',
          path: '/performance-analytics',
          icon: 'LineChart'
        },
        {
          label: 'Trade Journal',
          path: '/trade-journal',
          icon: 'BookOpen'
        }
      ]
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
    return location?.pathname === '/performance-analytics' || location?.pathname === '/trade-journal';
  };

  const handleAnalyticsClick = () => {
    setAnalyticsExpanded(!analyticsExpanded);
  };

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleNavItemClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <button
        onClick={handleMobileMenuToggle}
        className="lg:hidden fixed top-4 left-4 z-50 w-11 h-11 flex items-center justify-center bg-card border border-border rounded-lg transition-smooth hover:bg-muted"
        aria-label="Toggle mobile menu"
      >
        <Icon name={mobileMenuOpen ? 'X' : 'Menu'} size={20} color="var(--color-foreground)" />
      </button>
      <aside
        className={`${
          isCollapsed ? 'sidebar-collapsed' : ''
        } fixed lg:fixed top-0 left-0 h-full bg-card border-r border-border z-100 transition-smooth ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 ${isCollapsed ? 'w-20' : 'w-60'}`}
      >
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <Icon name="TrendingUp" size={isCollapsed ? 20 : 24} color="#FFFFFF" />
          </div>
          {!isCollapsed && (
            <span className="ml-3 text-lg font-heading font-semibold text-foreground">
              GoldTrader Pro
            </span>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto scrollbar-custom p-4">
          <ul className="space-y-2">
            {navigationItems?.map((item, index) => {
              if (item?.submenu) {
                const isActive = isAnalyticsActive();
                return (
                  <li key={index}>
                    <button
                      onClick={handleAnalyticsClick}
                      className={`w-full flex items-center justify-between h-12 px-4 rounded-lg transition-smooth ${
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      <div className="flex items-center">
                        <Icon
                          name={item?.icon}
                          size={20}
                          color={isActive ? 'var(--color-primary-foreground)' : 'currentColor'}
                        />
                        {!isCollapsed && (
                          <span className="ml-3 text-sm font-medium">{item?.label}</span>
                        )}
                      </div>
                      {!isCollapsed && (
                        <Icon
                          name={analyticsExpanded ? 'ChevronUp' : 'ChevronDown'}
                          size={16}
                          color={isActive ? 'var(--color-primary-foreground)' : 'currentColor'}
                        />
                      )}
                    </button>
                    {analyticsExpanded && !isCollapsed && (
                      <ul className="mt-2 ml-4 space-y-1">
                        {item?.submenu?.map((subItem, subIndex) => {
                          const isSubActive = isActiveRoute(subItem?.path);
                          return (
                            <li key={subIndex}>
                              <Link
                                to={subItem?.path}
                                onClick={handleNavItemClick}
                                className={`flex items-center h-10 px-4 rounded-lg transition-smooth ${
                                  isSubActive
                                    ? 'bg-primary/20 text-primary' :'text-muted-foreground hover:bg-muted hover:text-foreground'
                                }`}
                              >
                                <Icon
                                  name={subItem?.icon}
                                  size={18}
                                  color={isSubActive ? 'var(--color-primary)' : 'currentColor'}
                                />
                                <span className="ml-3 text-sm">{subItem?.label}</span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              }

              const isActive = isActiveRoute(item?.path);
              return (
                <li key={index}>
                  <Link
                    to={item?.path}
                    onClick={handleNavItemClick}
                    className={`flex items-center justify-between h-12 px-4 rounded-lg transition-smooth ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <div className="flex items-center">
                      <Icon
                        name={item?.icon}
                        size={20}
                        color={isActive ? 'var(--color-primary-foreground)' : 'currentColor'}
                      />
                      {!isCollapsed && (
                        <span className="ml-3 text-sm font-medium">{item?.label}</span>
                      )}
                    </div>
                    {item?.badge && !isCollapsed && (
                      <span className="px-2 py-0.5 text-xs font-medium bg-error text-error-foreground rounded caption">
                        {item?.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {!isCollapsed && (
          <div className="p-4 border-t border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Icon name="User" size={20} color="var(--color-primary)" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">Trader Account</p>
                <p className="text-xs text-muted-foreground caption">Active Session</p>
              </div>
            </div>
          </div>
        )}
      </aside>
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-background z-50"
          onClick={handleMobileMenuToggle}
        />
      )}
    </>
  );
};

export default Sidebar;