import React, { useState } from 'react';
import type { InventoryItem } from '../types';
import PlusIcon from './icons/PlusIcon';

interface InventoryFormProps {
  onAddItem: (item: InventoryItem) => void;
}

const InventoryForm: React.FC<InventoryFormProps> = ({ onAddItem }) => {
  const [name, setName] = useState('');
  const [avgMonthlyUsage, setAvgMonthlyUsage] = useState('');
  const [maxMonthlyUsage, setMaxMonthlyUsage] = useState('');
  const [minLeadTimeDays, setMinLeadTimeDays] = useState('');
  const [maxLeadTimeDays, setMaxLeadTimeDays] = useState('');
  const [minOrderQuantity, setMinOrderQuantity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: InventoryItem = {
      id: new Date().toISOString(),
      name,
      avgMonthlyUsage: parseFloat(avgMonthlyUsage),
      maxMonthlyUsage: parseFloat(maxMonthlyUsage),
      minLeadTimeDays: parseInt(minLeadTimeDays, 10),
      maxLeadTimeDays: parseInt(maxLeadTimeDays, 10),
      minOrderQuantity: parseInt(minOrderQuantity, 10),
    };
    onAddItem(newItem);
    // Reset form
    setName('');
    setAvgMonthlyUsage('');
    setMaxMonthlyUsage('');
    setMinLeadTimeDays('');
    setMaxLeadTimeDays('');
    setMinOrderQuantity('');
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
      <form onSubmit={handleSubmit}>
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Add New Inventory Item</h2>
            <button type="submit" className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 transition-all duration-200">
                <PlusIcon className="w-5 h-5" />
                Add Item
            </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Item Name</label>
              <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-900 dark:text-white" />
            </div>
            <div>
              <label htmlFor="avgMonthlyUsage" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Avg. Monthly Usage</label>
              <input type="number" id="avgMonthlyUsage" value={avgMonthlyUsage} onChange={(e) => setAvgMonthlyUsage(e.target.value)} required min="0" step="0.01" className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-900 dark:text-white" />
            </div>
            <div>
              <label htmlFor="maxMonthlyUsage" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Max. Monthly Usage</label>
              <input type="number" id="maxMonthlyUsage" value={maxMonthlyUsage} onChange={(e) => setMaxMonthlyUsage(e.target.value)} required min="0" step="0.01" className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-900 dark:text-white" />
            </div>
            <div>
              <label htmlFor="minLeadTimeDays" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Min. Lead Time (Days)</label>
              <input type="number" id="minLeadTimeDays" value={minLeadTimeDays} onChange={(e) => setMinLeadTimeDays(e.target.value)} required min="0" className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-900 dark:text-white" />
            </div>
            <div>
              <label htmlFor="maxLeadTimeDays" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Max. Lead Time (Days)</label>
              <input type="number" id="maxLeadTimeDays" value={maxLeadTimeDays} onChange={(e) => setMaxLeadTimeDays(e.target.value)} required min="0" className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-900 dark:text-white" />
            </div>
            <div>
              <label htmlFor="minOrderQuantity" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Supplier Min. Order Qty</label>
              <input type="number" id="minOrderQuantity" value={minOrderQuantity} onChange={(e) => setMinOrderQuantity(e.target.value)} required min="0" className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-900 dark:text-white" />
            </div>
        </div>
      </form>
    </div>
  );
};

export default InventoryForm;