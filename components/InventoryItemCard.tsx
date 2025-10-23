import React from 'react';
import type { InventoryItem } from '../types';

interface InventoryItemCardProps {
  item: InventoryItem;
  onDeleteItem: (id: string) => void;
}

const InventoryItemCard: React.FC<InventoryItemCardProps> = ({ item, onDeleteItem }) => {
  const maxDailyUsage = item.maxMonthlyUsage / 30;
  const avgDailyUsage = item.avgMonthlyUsage / 30;
  
  const maxLeadTime = item.maxLeadTimeDays;
  const avgLeadTime = (item.minLeadTimeDays + item.maxLeadTimeDays) / 2;

  const safetyStock = (maxDailyUsage * maxLeadTime) - (avgDailyUsage * avgLeadTime);
  const reorderPoint = (avgDailyUsage * avgLeadTime) + safetyStock;
  const avgYearlyUsage = item.avgMonthlyUsage * 12;

  const minSuggestedInventory = reorderPoint;
  const maxSuggestedInventory = reorderPoint + item.avgMonthlyUsage;

  const monthlyOrderTarget = item.avgMonthlyUsage + reorderPoint;


  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6 flex flex-col justify-between transition-all hover:shadow-xl hover:scale-[1.02]">
      <div>
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white">{item.name}</h3>
        </div>

        <div className="mb-4 p-4 bg-green-50 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-700/50">
            <p className="font-bold text-green-800 dark:text-green-200 text-center">Suggested Initial Inventory</p>
            <p className="font-extrabold text-2xl text-green-600 dark:text-green-400 text-center mt-1">
                {Math.round(minSuggestedInventory)} – {Math.round(maxSuggestedInventory)}
                <span className="text-lg font-semibold ml-1">units</span>
            </p>
        </div>

        <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-700/50">
            <p className="font-bold text-blue-800 dark:text-blue-200 text-center">Monthly Order Target</p>
            <p className="font-extrabold text-2xl text-blue-600 dark:text-blue-400 text-center mt-1">
                {Math.round(monthlyOrderTarget)}
                <span className="text-lg font-semibold ml-1">units</span>
            </p>
            <p className="text-xs text-blue-600 dark:text-blue-300 text-center mt-1">Target inventory for a monthly reorder cycle.</p>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-slate-600 dark:text-slate-300">
            <p className="text-indigo-500 dark:text-indigo-400 font-bold col-span-2"><span className="font-semibold text-slate-800 dark:text-slate-100">Reorder Point:</span> {Math.round(reorderPoint)} units</p>
            <p><span className="font-semibold text-slate-800 dark:text-slate-100">Safety Stock:</span> {Math.round(safetyStock)} units</p>
            <p><span className="font-semibold text-slate-800 dark:text-slate-100">Avg. Lead Time:</span> {avgLeadTime.toFixed(1)} days</p>
            <p><span className="font-semibold text-slate-800 dark:text-slate-100">Avg. Monthly Usage:</span> {item.avgMonthlyUsage} units</p>
            <p><span className="font-semibold text-slate-800 dark:text-slate-100">Max. Monthly Usage:</span> {item.maxMonthlyUsage} units</p>
            <p><span className="font-semibold text-slate-800 dark:text-slate-100">Avg. Yearly Usage:</span> {Math.round(avgYearlyUsage)} units</p>
            <p><span className="font-semibold text-slate-800 dark:text-slate-100">Min. Order Qty:</span> {item.minOrderQuantity} units</p>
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