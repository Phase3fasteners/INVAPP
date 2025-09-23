import React from 'react';
import type { InventoryItem } from '../types';
import InventoryItemCard from './InventoryItemCard';

interface InventoryListProps {
  items: InventoryItem[];
  onDeleteItem: (id: string) => void;
}

const InventoryList: React.FC<InventoryListProps> = ({ items, onDeleteItem }) => {
  if (items.length === 0) {
    return (
        <div className="text-center py-16 px-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-200">No Inventory Items</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Add an item using the form above to get started.</p>
        </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => (
        <InventoryItemCard key={item.id} item={item} onDeleteItem={onDeleteItem} />
      ))}
    </div>
  );
};

export default InventoryList;
