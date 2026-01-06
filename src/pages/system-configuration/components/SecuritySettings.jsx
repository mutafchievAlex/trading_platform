import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const SecuritySettings = ({ settings, onSave }) => {
  const [securityConfig, setSecurityConfig] = useState(settings);
  const [isEditing, setIsEditing] = useState(false);

  const handleInputChange = (field, value) => {
    setSecurityConfig(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onSave(securityConfig);
    setIsEditing(false);
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-error/20 flex items-center justify-center">
            <Icon name="Shield" size={20} color="var(--color-error)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
              Security Settings
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground caption">
              Configure authentication and access controls
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsEditing(!isEditing)}
          iconName={isEditing ? 'X' : 'Edit3'}
        />
      </div>
      <div className="space-y-4 md:space-y-6">
        <div className="space-y-3 md:space-y-4">
          <Input
            label="Session Timeout (minutes)"
            type="number"
            value={securityConfig?.sessionTimeout}
            onChange={(e) => handleInputChange('sessionTimeout', e?.target?.value)}
            disabled={!isEditing}
            description="Automatic logout after inactivity"
          />

          <Input
            label="Max Login Attempts"
            type="number"
            value={securityConfig?.maxLoginAttempts}
            onChange={(e) => handleInputChange('maxLoginAttempts', e?.target?.value)}
            disabled={!isEditing}
            description="Account lockout threshold"
          />

          <Input
            label="Password Expiry (days)"
            type="number"
            value={securityConfig?.passwordExpiry}
            onChange={(e) => handleInputChange('passwordExpiry', e?.target?.value)}
            disabled={!isEditing}
            description="Force password change interval"
          />
        </div>

        <div className="p-3 md:p-4 bg-muted/30 rounded-lg space-y-3">
          <h4 className="text-sm md:text-base font-heading font-semibold text-foreground mb-3">
            Security Features
          </h4>
          <Checkbox
            label="Two-Factor Authentication"
            description="Require 2FA for all logins"
            checked={securityConfig?.twoFactorEnabled}
            onChange={(e) => handleInputChange('twoFactorEnabled', e?.target?.checked)}
            disabled={!isEditing}
          />
          <Checkbox
            label="IP Whitelisting"
            description="Restrict access to specific IP addresses"
            checked={securityConfig?.ipWhitelistEnabled}
            onChange={(e) => handleInputChange('ipWhitelistEnabled', e?.target?.checked)}
            disabled={!isEditing}
          />
          <Checkbox
            label="Audit Logging"
            description="Log all system activities"
            checked={securityConfig?.auditLoggingEnabled}
            onChange={(e) => handleInputChange('auditLoggingEnabled', e?.target?.checked)}
            disabled={!isEditing}
          />
          <Checkbox
            label="API Rate Limiting"
            description="Limit API requests per minute"
            checked={securityConfig?.rateLimitingEnabled}
            onChange={(e) => handleInputChange('rateLimitingEnabled', e?.target?.checked)}
            disabled={!isEditing}
          />
        </div>

        {isEditing && (
          <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
            <Button
              variant="default"
              onClick={handleSave}
              iconName="Save"
              iconPosition="left"
              fullWidth
              className="sm:flex-1"
            >
              Save Security Settings
            </Button>
            <Button
              variant="outline"
              onClick={() => setIsEditing(false)}
              fullWidth
              className="sm:flex-1"
            >
              Cancel
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SecuritySettings;