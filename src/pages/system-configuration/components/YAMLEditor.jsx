import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const YAMLEditor = ({ title, content, onSave, onValidate }) => {
  const [editorContent, setEditorContent] = useState(content);
  const [isEditing, setIsEditing] = useState(false);
  const [validationStatus, setValidationStatus] = useState(null);

  const handleValidate = () => {
    const result = onValidate(editorContent);
    setValidationStatus(result);
    setTimeout(() => setValidationStatus(null), 3000);
  };

  const handleSave = () => {
    onSave(editorContent);
    setIsEditing(false);
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
            <Icon name="FileCode" size={20} color="var(--color-secondary)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
              {title}
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground caption">
              YAML configuration editor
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
      <div className="relative">
        <textarea
          value={editorContent}
          onChange={(e) => setEditorContent(e?.target?.value)}
          disabled={!isEditing}
          className="w-full h-64 md:h-80 p-3 md:p-4 bg-muted border border-border rounded-lg text-xs md:text-sm font-mono text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring transition-smooth scrollbar-custom"
          style={{ fontFamily: 'Fira Code, monospace' }}
        />
        {validationStatus && (
          <div
            className={`absolute top-2 right-2 px-3 py-1.5 rounded-lg caption ${
              validationStatus?.valid
                ? 'bg-success/20 text-success' :'bg-error/20 text-error'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Icon
                name={validationStatus?.valid ? 'CheckCircle2' : 'XCircle'}
                size={14}
                color="currentColor"
              />
              <span className="text-xs font-medium">{validationStatus?.message}</span>
            </div>
          </div>
        )}
      </div>
      {isEditing && (
        <div className="flex flex-col sm:flex-row gap-2 md:gap-3 mt-4">
          <Button
            variant="outline"
            onClick={handleValidate}
            iconName="CheckCircle2"
            iconPosition="left"
            fullWidth
            className="sm:flex-1"
          >
            Validate Syntax
          </Button>
          <Button
            variant="default"
            onClick={handleSave}
            iconName="Save"
            iconPosition="left"
            fullWidth
            className="sm:flex-1"
          >
            Save Changes
          </Button>
        </div>
      )}
    </div>
  );
};

export default YAMLEditor;