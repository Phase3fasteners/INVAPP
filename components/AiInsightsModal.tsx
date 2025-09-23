import React from 'react';
import type { AiAnalysis } from '../types';
import CloseIcon from './icons/CloseIcon';

interface AiInsightsModalProps {
  analysis: AiAnalysis | null;
  isLoading: boolean;
  onClose: () => void;
}

const AiInsightsModal: React.FC<AiInsightsModalProps> = ({ analysis, isLoading, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center p-4 z-50 transition-opacity"
      onClick={onClose}
    >
      <div 
        className="bg-slate-50 dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8 border border-slate-200 dark:border-slate-700 relative transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
        >
          <CloseIcon className="w-6 h-6" />
        </button>

        <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-6 text-center">
          AI Inventory Analysis
        </h2>

        {isLoading && (
          <div className="flex flex-col items-center justify-center min-h-[300px]">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-500"></div>
            <p className="text-slate-600 dark:text-slate-300 mt-4">Analyzing your inventory...</p>
          </div>
        )}
        
        {!isLoading && analysis && (
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-3 border-b-2 border-indigo-300 dark:border-indigo-700 pb-2">Most Critical Item</h3>
              <div className="bg-red-100 dark:bg-red-900/30 border-l-4 border-red-500 p-4 rounded-r-lg">
                <p className="text-lg font-bold text-red-800 dark:text-red-200">{analysis.mostCriticalItem.name}</p>
                <p className="text-red-700 dark:text-red-300 mt-1">{analysis.mostCriticalItem.reason}</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-3 border-b-2 border-amber-300 dark:border-amber-700 pb-2">Items to Reorder</h3>
              {analysis.itemsToReorder.length > 0 ? (
                <ul className="space-y-3">
                  {analysis.itemsToReorder.map(item => (
                    <li key={item.name} className="bg-amber-100 dark:bg-amber-900/30 p-4 rounded-lg flex justify-between items-center">
                      <span className="font-semibold text-amber-800 dark:text-amber-200">{item.name}</span>
                      <span className="text-sm text-amber-700 dark:text-amber-300">
                        Stock: {item.currentStock} / Reorder Point: {item.reorderPoint}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-slate-500 dark:text-slate-400">No items currently require reordering. Great job!</p>
              )}
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-3 border-b-2 border-sky-300 dark:border-sky-700 pb-2">General Advice</h3>
              <div className="bg-sky-100 dark:bg-sky-900/30 p-4 rounded-lg">
                <p className="text-sky-800 dark:text-sky-200">{analysis.generalAdvice}</p>
              </div>
            </div>
          </div>
        )}

        {!isLoading && !analysis && (
             <div className="text-center py-10">
                <p className="text-slate-600 dark:text-slate-300">Could not retrieve AI analysis. Please try again.</p>
             </div>
        )}
      </div>
    </div>
  );
};

export default AiInsightsModal;
