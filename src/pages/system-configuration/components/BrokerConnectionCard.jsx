import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const BrokerConnectionCard = ({ broker, onTest, onSave, onDisconnect }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [credentials, setCredentials] = useState({
    apiKey: broker?.apiKey || '',
    apiSecret: broker?.apiSecret || '',
    accountId: broker?.accountId || ''
  });

  const handleInputChange = (field, value) => {
    setCredentials(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onSave(broker?.id, credentials);
    setIsEditing(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
        return 'text-success';
      case 'disconnected':
        return 'text-error';
      case 'testing':
        return 'text-warning';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected':
        return 'CheckCircle2';
      case 'disconnected':
        return 'XCircle';
      case 'testing':
        return 'Loader2';
      default:
        return 'Circle';
    }
  };

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
            <Icon name="Database" size={24} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
              {broker?.name}
            </h3>
            <div className="flex items-center space-x-2 mt-1">
              <Icon
                name={getStatusIcon(broker?.status)}
                size={16}
                color={`var(--color-${broker?.status === 'connected' ? 'success' : broker?.status === 'disconnected' ? 'error' : 'warning'})`}
                className={broker?.status === 'testing' ? 'animate-spin' : ''}
              />
              <span className={`text-xs md:text-sm caption ${getStatusColor(broker?.status)}`}>
                {broker?.status?.charAt(0)?.toUpperCase() + broker?.status?.slice(1)}
              </span>
            </div>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsEditing(!isEditing)}
          iconName={isEditing ? 'X' : 'Settings'}
        />
      </div>
      {broker?.status === 'connected' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-4 p-3 md:p-4 bg-muted/50 rounded-lg">
          <div>
            <p className="text-xs caption text-muted-foreground mb-1">Latency</p>
            <p className="text-sm md:text-base font-medium text-foreground data-text">
              {broker?.latency}ms
            </p>
          </div>
          <div>
            <p className="text-xs caption text-muted-foreground mb-1">Last Ping</p>
            <p className="text-sm md:text-base font-medium text-foreground">
              {broker?.lastPing}
            </p>
          </div>
          <div>
            <p className="text-xs caption text-muted-foreground mb-1">Uptime</p>
            <p className="text-sm md:text-base font-medium text-foreground data-text">
              {broker?.uptime}
            </p>
          </div>
        </div>
      )}
      {isEditing && (
        <div className="space-y-3 md:space-y-4 mb-4">
          <Input
            label="API Key"
            type="password"
            placeholder="Enter API key"
            value={credentials?.apiKey}
            onChange={(e) => handleInputChange('apiKey', e?.target?.value)}
            description="Your broker API key for authentication"
          />
          <Input
            label="API Secret"
            type="password"
            placeholder="Enter API secret"
            value={credentials?.apiSecret}
            onChange={(e) => handleInputChange('apiSecret', e?.target?.value)}
            description="Your broker API secret key"
          />
          <Input
            label="Account ID"
            type="text"
            placeholder="Enter account ID"
            value={credentials?.accountId}
            onChange={(e) => handleInputChange('accountId', e?.target?.value)}
            description="Your trading account identifier"
          />
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
        {isEditing ? (
          <>
            <Button
              variant="default"
              onClick={handleSave}
              iconName="Save"
              iconPosition="left"
              fullWidth
              className="sm:flex-1"
            >
              Save Configuration
            </Button>
            <Button
              variant="outline"
              onClick={() => setIsEditing(false)}
              fullWidth
              className="sm:flex-1"
            >
              Cancel
            </Button>
          </>
        ) : (
          <>
            <Button
              variant="outline"
              onClick={() => onTest(broker?.id)}
              iconName="Zap"
              iconPosition="left"
              disabled={broker?.status === 'testing'}
              fullWidth
              className="sm:flex-1"
            >
              Test Connection
            </Button>
            {broker?.status === 'connected' && (
              <Button
                variant="destructive"
                onClick={() => onDisconnect(broker?.id)}
                iconName="Power"
                iconPosition="left"
                fullWidth
                className="sm:flex-1"
              >
                Disconnect
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default BrokerConnectionCard;