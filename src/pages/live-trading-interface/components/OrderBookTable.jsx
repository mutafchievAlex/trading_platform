import React from 'react';
import Icon from '../../../components/AppIcon';


const OrderBookTable = ({ orders, onCancel, onModify }) => {
  const getOrderTypeColor = (type) => {
    switch (type) {
      case 'BUY_LIMIT':
        return 'text-success';
      case 'SELL_LIMIT':
        return 'text-error';
      case 'BUY_STOP':
        return 'text-primary';
      case 'SELL_STOP':
        return 'text-warning';
      default:
        return 'text-foreground';
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      PENDING: 'bg-warning/20 text-warning',
      PARTIAL: 'bg-primary/20 text-primary',
      FILLED: 'bg-success/20 text-success',
      CANCELLED: 'bg-muted text-muted-foreground'
    };

    return (
      <span className={`px-2 py-0.5 text-xs font-medium rounded caption ${styles?.[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-4 md:p-5 lg:p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
              <Icon name="ListOrdered" size={20} color="var(--color-secondary)" />
            </div>
            <div>
              <h3 className="text-base md:text-lg lg:text-xl font-heading font-semibold text-foreground">
                Order Book
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground caption">
                {orders?.length} pending orders
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto scrollbar-custom">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground caption">
                Order ID
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground caption">
                Type
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground caption">
                Symbol
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground caption">
                Lot Size
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground caption">
                Entry Price
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground caption">
                SL/TP
              </th>
              <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground caption">
                Status
              </th>
              <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground caption">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {orders?.map((order) => (
              <tr key={order?.id} className="hover:bg-muted/30 transition-smooth">
                <td className="px-4 py-3">
                  <span className="text-sm font-medium text-foreground data-text">
                    #{order?.id}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-sm font-medium ${getOrderTypeColor(order?.type)}`}>
                    {order?.type}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm font-medium text-foreground">
                    {order?.symbol}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="text-sm text-foreground data-text">
                    {order?.lotSize}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="text-sm font-medium text-foreground data-text">
                    ${order?.entryPrice?.toFixed(2)}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="text-xs space-y-1">
                    <div className="text-error data-text">
                      SL: ${order?.stopLoss?.toFixed(2)}
                    </div>
                    <div className="text-success data-text">
                      TP: ${order?.takeProfit?.toFixed(2)}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  {getStatusBadge(order?.status)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => onModify(order?.id)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted transition-smooth"
                      aria-label="Modify order"
                    >
                      <Icon name="Edit" size={16} color="var(--color-primary)" />
                    </button>
                    <button
                      onClick={() => onCancel(order?.id)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted transition-smooth"
                      aria-label="Cancel order"
                    >
                      <Icon name="Trash2" size={16} color="var(--color-error)" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {orders?.length === 0 && (
        <div className="p-8 md:p-12 text-center">
          <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center">
            <Icon name="ListOrdered" size={32} color="var(--color-muted-foreground)" />
          </div>
          <p className="text-sm md:text-base text-muted-foreground caption">
            No pending orders
          </p>
        </div>
      )}
    </div>
  );
};

export default OrderBookTable;