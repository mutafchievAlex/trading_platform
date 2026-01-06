import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ExportModal = ({ isOpen, onClose, onExport, totalTrades }) => {
  const [format, setFormat] = useState('csv');
  const [columns, setColumns] = useState({
    entryTime: true,
    exitTime: true,
    symbol: true,
    direction: true,
    size: true,
    entryPrice: true,
    exitPrice: true,
    pnl: true,
    strategy: true,
    entryReason: false,
    exitReason: false,
    indicators: false,
    costs: false
  });

  const formatOptions = [
    { value: 'csv', label: 'CSV (Comma Separated)' },
    { value: 'json', label: 'JSON (JavaScript Object)' },
    { value: 'xlsx', label: 'Excel (XLSX)' }
  ];

  const handleColumnToggle = (column) => {
    setColumns((prev) => ({ ...prev, [column]: !prev?.[column] }));
  };

  const handleSelectAll = () => {
    const allSelected = Object.values(columns)?.every((val) => val);
    const newColumns = {};
    Object.keys(columns)?.forEach((key) => {
      newColumns[key] = !allSelected;
    });
    setColumns(newColumns);
  };

  const handleExport = () => {
    const selectedColumns = Object.keys(columns)?.filter((key) => columns?.[key]);
    onExport({ format, columns: selectedColumns });
    onClose();
  };

  const selectedCount = Object.values(columns)?.filter((val) => val)?.length;

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-background z-200" onClick={onClose} />
      <div className="fixed inset-0 flex items-center justify-center z-300 p-4">
        <div className="bg-card border border-border rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto scrollbar-custom">
          <div className="sticky top-0 bg-card border-b border-border p-6 z-10">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
                  Export Trade Journal
                </h3>
                <p className="text-sm text-muted-foreground caption">
                  Export {totalTrades} trades with selected columns
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted transition-smooth"
                aria-label="Close modal"
              >
                <Icon name="X" size={20} color="var(--color-foreground)" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <Select
                label="Export Format"
                description="Choose the file format for export"
                options={formatOptions}
                value={format}
                onChange={setFormat}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-sm font-heading font-semibold text-foreground mb-1">
                    Select Columns
                  </h4>
                  <p className="text-xs text-muted-foreground caption">
                    {selectedCount} of {Object.keys(columns)?.length} columns selected
                  </p>
                </div>
                <Button variant="outline" size="sm" onClick={handleSelectAll}>
                  {Object.values(columns)?.every((val) => val) ? 'Deselect All' : 'Select All'}
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Checkbox
                  label="Entry Time"
                  checked={columns?.entryTime}
                  onChange={() => handleColumnToggle('entryTime')}
                />
                <Checkbox
                  label="Exit Time"
                  checked={columns?.exitTime}
                  onChange={() => handleColumnToggle('exitTime')}
                />
                <Checkbox
                  label="Symbol"
                  checked={columns?.symbol}
                  onChange={() => handleColumnToggle('symbol')}
                />
                <Checkbox
                  label="Direction"
                  checked={columns?.direction}
                  onChange={() => handleColumnToggle('direction')}
                />
                <Checkbox
                  label="Size"
                  checked={columns?.size}
                  onChange={() => handleColumnToggle('size')}
                />
                <Checkbox
                  label="Entry Price"
                  checked={columns?.entryPrice}
                  onChange={() => handleColumnToggle('entryPrice')}
                />
                <Checkbox
                  label="Exit Price"
                  checked={columns?.exitPrice}
                  onChange={() => handleColumnToggle('exitPrice')}
                />
                <Checkbox
                  label="P&L"
                  checked={columns?.pnl}
                  onChange={() => handleColumnToggle('pnl')}
                />
                <Checkbox
                  label="Strategy"
                  checked={columns?.strategy}
                  onChange={() => handleColumnToggle('strategy')}
                />
                <Checkbox
                  label="Entry Reason"
                  checked={columns?.entryReason}
                  onChange={() => handleColumnToggle('entryReason')}
                />
                <Checkbox
                  label="Exit Reason"
                  checked={columns?.exitReason}
                  onChange={() => handleColumnToggle('exitReason')}
                />
                <Checkbox
                  label="Indicators"
                  checked={columns?.indicators}
                  onChange={() => handleColumnToggle('indicators')}
                />
                <Checkbox
                  label="Costs (Slippage, Spread, Commission)"
                  checked={columns?.costs}
                  onChange={() => handleColumnToggle('costs')}
                />
              </div>
            </div>
          </div>

          <div className="sticky bottom-0 bg-card border-t border-border p-6 z-10">
            <div className="flex items-center justify-end space-x-3">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                onClick={handleExport}
                iconName="Download"
                iconPosition="left"
                disabled={selectedCount === 0}
              >
                Export {totalTrades} Trades
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ExportModal;