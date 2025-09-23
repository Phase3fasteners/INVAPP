import React from 'react';
import type { InventoryItem } from '../types';

interface InventoryItemCardProps {
  item: InventoryItem;
  onDeleteItem: (id: string) => void;
}

const InventoryItemCard: React.FC<InventoryItemCardProps> = ({ item, onDeleteItem }) => {
  const avgDailyUsage = item.avgMonthlyUsage / 30;
  const maxDailyUsage = item.maxMonthlyUsage / 30;

  const safetyStock = (maxDailyUsage * item.maxLeadTimeDays) - (avgDailyUsage * item.leadTimeDays);
  const reorderPoint = (avgDailyUsage * item.leadTimeDays) + safetyStock;

  const getStatus = () => {
    if (item.currentStock <= 0) {
      return {
        label: 'Stockout',
        color: 'bg-red-500 border-red-700 text-white',
        textColor: 'text-red-500 dark:text-red-400'
      };
    }
    if (item.currentStock <= reorderPoint) {
      return {
        label: 'Reorder',
        color: 'bg-amber-400 border-amber-600 text-amber-900',
        textColor: 'text-amber-500 dark:text-amber-400'
      };
    }
    return {
      label: 'OK',
      color: 'bg-green-500 border-green-700 text-white',
      textColor: 'text-green-500 dark:text-green-400'
    };
  };

  const status = getStatus();

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6 flex flex-col justify-between transition-all hover:shadow-xl hover:scale-[1.02]">
      <div>
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white">{item.name}</h3>
          <span className={`px-3 py-1 text-sm font-bold rounded-full ${status.color}`}>
            {status.label}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-slate-600 dark:text-slate-300">
            <p><span className="font-semibold text-slate-800 dark:text-slate-100">Current Stock:</span> {item.currentStock}</p>
            <p className={`${status.textColor} font-bold`}><span className="font-semibold text-slate-800 dark:text-slate-100">Reorder Point:</span> {Math.round(reorderPoint)}</p>
            <p><span className="font-semibold text-slate-800 dark:text-slate-100">Safety Stock:</span> {Math.round(safetyStock)}</p>
            <p><span className="font-semibold text-slate-800 dark:text-slate-100">Lead Time:</span> {item.leadTimeDays} days</p>
        </div>
      </div>
      <div className="mt-6 flex justify-end">
        <button
          onClick={() => onDeleteItem(item.id)}
          className="px-4 py-2 text-sm font-medium text-red-600 dark:text-red-500 bg-red-100 dark:bg-red-900/50 rounded-lg hover:bg-red-200 dark:hover:bg-red-900 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default InventoryItemCard;
