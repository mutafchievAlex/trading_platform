import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const OrderForm = ({ onSubmit, currentPrice }) => {
  const [orderType, setOrderType] = useState('market');
  const [tradeDirection, setTradeDirection] = useState('buy');
  const [lotSize, setLotSize] = useState('0.10');
  const [stopLoss, setStopLoss] = useState('');
  const [takeProfit, setTakeProfit] = useState('');
  const [limitPrice, setLimitPrice] = useState('');
  const [riskPercentage, setRiskPercentage] = useState('1');

  const orderTypeOptions = [
    { value: 'market', label: 'Market Order' },
    { value: 'limit', label: 'Limit Order' },
    { value: 'stop', label: 'Stop Order' }
  ];

  const calculateRisk = () => {
    if (!stopLoss || !lotSize) return 0;
    const slDifference = Math.abs(currentPrice - parseFloat(stopLoss));
    const risk = slDifference * parseFloat(lotSize) * 100;
    return risk?.toFixed(2);
  };

  const calculateReward = () => {
    if (!takeProfit || !lotSize) return 0;
    const tpDifference = Math.abs(parseFloat(takeProfit) - currentPrice);
    const reward = tpDifference * parseFloat(lotSize) * 100;
    return reward?.toFixed(2);
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    onSubmit({
      orderType,
      tradeDirection,
      lotSize: parseFloat(lotSize),
      stopLoss: parseFloat(stopLoss),
      takeProfit: parseFloat(takeProfit),
      limitPrice: limitPrice ? parseFloat(limitPrice) : null,
      riskPercentage: parseFloat(riskPercentage)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-4 md:p-5 lg:p-6">
      <div className="flex items-center gap-3 mb-4 md:mb-5 lg:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center">
          <Icon name="TrendingUp" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h3 className="text-base md:text-lg lg:text-xl font-heading font-semibold text-foreground">
            New Order
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground caption">
            Place market or pending orders
          </p>
        </div>
      </div>
      <div className="space-y-4">
        <Select
          label="Order Type"
          options={orderTypeOptions}
          value={orderType}
          onChange={setOrderType}
        />

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setTradeDirection('buy')}
            className={`h-12 rounded-lg font-medium transition-smooth ${
              tradeDirection === 'buy' ?'bg-success text-success-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            BUY
          </button>
          <button
            type="button"
            onClick={() => setTradeDirection('sell')}
            className={`h-12 rounded-lg font-medium transition-smooth ${
              tradeDirection === 'sell' ?'bg-error text-error-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            SELL
          </button>
        </div>

        {orderType !== 'market' && (
          <Input
            label="Limit/Stop Price"
            type="number"
            step="0.01"
            placeholder="Enter price"
            value={limitPrice}
            onChange={(e) => setLimitPrice(e?.target?.value)}
            required
          />
        )}

        <Input
          label="Lot Size"
          type="number"
          step="0.01"
          placeholder="0.10"
          value={lotSize}
          onChange={(e) => setLotSize(e?.target?.value)}
          description="Standard lot size for XAUUSD"
          required
        />

        <Input
          label="Stop Loss"
          type="number"
          step="0.01"
          placeholder="Enter SL price"
          value={stopLoss}
          onChange={(e) => setStopLoss(e?.target?.value)}
          required
        />

        <Input
          label="Take Profit"
          type="number"
          step="0.01"
          placeholder="Enter TP price"
          value={takeProfit}
          onChange={(e) => setTakeProfit(e?.target?.value)}
          required
        />

        <Input
          label="Risk Percentage"
          type="number"
          step="0.25"
          min="0.25"
          max="5"
          placeholder="1.00"
          value={riskPercentage}
          onChange={(e) => setRiskPercentage(e?.target?.value)}
          description="Percentage of account balance to risk"
          required
        />

        <div className="bg-muted/50 rounded-lg p-3 md:p-4 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs md:text-sm text-muted-foreground caption">
              Estimated Risk
            </span>
            <span className="text-sm md:text-base font-medium text-error data-text">
              ${calculateRisk()}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs md:text-sm text-muted-foreground caption">
              Estimated Reward
            </span>
            <span className="text-sm md:text-base font-medium text-success data-text">
              ${calculateReward()}
            </span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-border">
            <span className="text-xs md:text-sm font-medium text-foreground">
              Risk/Reward Ratio
            </span>
            <span className="text-sm md:text-base font-semibold text-primary data-text">
              1:{calculateRisk() > 0 ? (calculateReward() / calculateRisk())?.toFixed(2) : '0.00'}
            </span>
          </div>
        </div>

        <Button
          type="submit"
          variant={tradeDirection === 'buy' ? 'success' : 'destructive'}
          fullWidth
          iconName="Send"
          iconPosition="right"
        >
          {tradeDirection === 'buy' ? 'Place Buy Order' : 'Place Sell Order'}
        </Button>
      </div>
    </form>
  );
};

export default OrderForm;