import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const TradingSessionTimer = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [sessions, setSessions] = useState([
    {
      name: 'Asia',
      start: '00:00',
      end: '09:00',
      color: '#F59E0B',
      volatility: 'Medium',
      active: false,
      timeRemaining: ''
    },
    {
      name: 'London',
      start: '08:00',
      end: '17:00',
      color: '#10B981',
      volatility: 'High',
      active: true,
      timeRemaining: ''
    },
    {
      name: 'New York',
      start: '13:00',
      end: '22:00',
      color: '#0EA5E9',
      volatility: 'High',
      active: false,
      timeRemaining: ''
    }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);

      const currentHour = now?.getUTCHours();
      const currentMinute = now?.getUTCMinutes();

      const updatedSessions = sessions?.map(session => {
        const [startHour] = session?.start?.split(':')?.map(Number);
        const [endHour] = session?.end?.split(':')?.map(Number);

        let isActive = false;
        let timeRemaining = '';

        if (startHour < endHour) {
          isActive = currentHour >= startHour && currentHour < endHour;
          if (isActive) {
            const remainingHours = endHour - currentHour - 1;
            const remainingMinutes = 60 - currentMinute;
            timeRemaining = `${remainingHours}h ${remainingMinutes}m`;
          }
        } else {
          isActive = currentHour >= startHour || currentHour < endHour;
          if (isActive) {
            if (currentHour >= startHour) {
              const remainingHours = 24 - currentHour + endHour - 1;
              const remainingMinutes = 60 - currentMinute;
              timeRemaining = `${remainingHours}h ${remainingMinutes}m`;
            } else {
              const remainingHours = endHour - currentHour - 1;
              const remainingMinutes = 60 - currentMinute;
              timeRemaining = `${remainingHours}h ${remainingMinutes}m`;
            }
          }
        }

        return { ...session, active: isActive, timeRemaining };
      });

      setSessions(updatedSessions);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getVolatilityColor = (volatility) => {
    switch (volatility) {
      case 'High':
        return 'text-error';
      case 'Medium':
        return 'text-warning';
      case 'Low':
        return 'text-success';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
          <Icon name="Clock" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">Trading Sessions</h2>
          <p className="text-xs md:text-sm text-muted-foreground caption">
            {currentTime?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })} UTC
          </p>
        </div>
      </div>
      <div className="space-y-3 md:space-y-4">
        {sessions?.map((session, index) => (
          <div key={index} className={`p-4 rounded-lg border transition-smooth ${
            session?.active 
              ? 'bg-background border-border elevation-1' :'bg-muted/30 border-transparent'
          }`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div 
                  className={`w-3 h-3 rounded-full ${session?.active ? 'animate-pulse' : ''}`}
                  style={{ backgroundColor: session?.active ? session?.color : 'var(--color-muted)' }}
                />
                <div>
                  <h3 className={`text-sm md:text-base font-heading font-semibold ${
                    session?.active ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {session?.name}
                  </h3>
                  <p className="text-xs text-muted-foreground caption">
                    {session?.start} - {session?.end} UTC
                  </p>
                </div>
              </div>
              <span className={`px-2 md:px-3 py-1 text-xs font-medium rounded caption ${
                session?.active 
                  ? 'bg-success/20 text-success' :'bg-muted text-muted-foreground'
              }`}>
                {session?.active ? 'Active' : 'Closed'}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Icon name="Activity" size={14} color="var(--color-muted-foreground)" />
                <span className="text-xs md:text-sm text-muted-foreground caption">Volatility:</span>
                <span className={`text-xs md:text-sm font-medium ${getVolatilityColor(session?.volatility)}`}>
                  {session?.volatility}
                </span>
              </div>
              {session?.active && session?.timeRemaining && (
                <div className="flex items-center gap-2">
                  <Icon name="Timer" size={14} color="var(--color-muted-foreground)" />
                  <span className="text-xs md:text-sm text-foreground font-medium data-text">
                    {session?.timeRemaining}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 md:mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs md:text-sm">
          <span className="text-muted-foreground caption">Market Overlap</span>
          <div className="flex items-center gap-2">
            {sessions?.filter(s => s?.active)?.length > 1 ? (
              <>
                <div className="w-2 h-2 rounded-full bg-error animate-pulse" />
                <span className="text-error font-medium">High Activity Period</span>
              </>
            ) : (
              <>
                <div className="w-2 h-2 rounded-full bg-success" />
                <span className="text-success font-medium">Normal Activity</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TradingSessionTimer;