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
  const [leadTimeDays, setLeadTimeDays] = useState('');
  const [maxLeadTimeDays, setMaxLeadTimeDays] = useState('');
  const [currentStock, setCurrentStock] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: InventoryItem = {
      id: new Date().toISOString(),
      name,
      avgMonthlyUsage: parseFloat(avgMonthlyUsage),
      maxMonthlyUsage: parseFloat(maxMonthlyUsage),
      leadTimeDays: parseInt(leadTimeDays, 10),
      maxLeadTimeDays: parseInt(maxLeadTimeDays, 10),
      currentStock: parseInt(currentStock, 10),
    };
    onAddItem(newItem);
    // Reset form
    setName('');
    setAvgMonthlyUsage('');
    setMaxMonthlyUsage('');
    setLeadTimeDays('');
    setMaxLeadTimeDays('');
    setCurrentStock('');
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Add New Inventory Item</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3">
          <label htmlFor="name" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Item Name</label>
          <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-900 dark:text-white" />
        </div>
        <div>
          <label htmlFor="currentStock" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Current Stock</label>
          <input type="number" id="currentStock" value={currentStock} onChange={(e) => setCurrentStock(e.target.value)} required min="0" className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-900 dark:text-white" />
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
          <label htmlFor="leadTimeDays" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Avg. Lead Time (Days)</label>
          <input type="number" id="leadTimeDays" value={leadTimeDays} onChange={(e) => setLeadTimeDays(e.target.value)} required min="0" className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-900 dark:text-white" />
        </div>
        <div>
          <label htmlFor="maxLeadTimeDays" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Max. Lead Time (Days)</label>
          <input type="number" id="maxLeadTimeDays" value={maxLeadTimeDays} onChange={(e) => setMaxLeadTimeDays(e.target.value)} required min="0" className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-900 dark:text-white" />
        </div>
        <div className="lg:col-span-3">
          <button type="submit" className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 transition-all duration-200">
            <PlusIcon className="w-5 h-5" />
            Add Item
          </button>
        </div>
      </form>
    </div>
  );
};

export default InventoryForm;
