import React, { useState, useEffect } from 'react';
import InventoryForm from './components/InventoryForm';
import InventoryList from './components/InventoryList';
import AiInsightsModal from './components/AiInsightsModal';
import type { InventoryItem, AiAnalysis } from './types';
import { getInventoryAnalysis } from './services/geminiService';
import SparklesIcon from './components/icons/SparklesIcon';

// Start with no sample data
const initialData: InventoryItem[] = [];


const App: React.FC = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>(() => {
    const savedInventory = localStorage.getItem('inventory');
    return savedInventory ? JSON.parse(savedInventory) : initialData;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<AiAnalysis | null>(null);

  useEffect(() => {
    localStorage.setItem('inventory', JSON.stringify(inventory));
  }, [inventory]);

  const handleAddItem = (item: InventoryItem) => {
    setInventory([...inventory, item]);
  };

  const handleDeleteItem = (id: string) => {
    setInventory(inventory.filter(item => item.id !== id));
  };

  const handleGetAnalysis = async () => {
    setIsModalOpen(true);
    setIsLoadingAnalysis(true);
    setAiAnalysis(null);
    const analysis = await getInventoryAnalysis(inventory);
    setAiAnalysis(analysis);
    setIsLoadingAnalysis(false);
  };


  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">
                STOCK LEVEL AND RE-ORDER AMOUNT BASED ON USAGE AND LEAD TIME
            </h1>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Calculate reorder points and get AI-powered insights to optimize your stock levels.
            </p>
        </header>

        <section className="mb-12">
          <InventoryForm onAddItem={handleAddItem} />
        </section>

        <section>
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Estimated Inventory for a New Item</h2>
            <button
                onClick={handleGetAnalysis}
                disabled={inventory.length === 0}
                className="mt-4 md:mt-0 flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold rounded-lg shadow-md hover:from-purple-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <SparklesIcon className="w-5 h-5" />
                Get AI Insights
            </button>
          </div>
          <InventoryList items={inventory} onDeleteItem={handleDeleteItem} />
        </section>

        <footer className="text-center mt-16 text-sm text-slate-500 dark:text-slate-400">
          <p>Powered by React, Tailwind CSS, and Gemini API</p>
        </footer>
      </main>

      {isModalOpen && (
          <AiInsightsModal 
              analysis={aiAnalysis}
              isLoading={isLoadingAnalysis}
              onClose={() => setIsModalOpen(false)}
          />
      )}
    </div>
  );
};

export default App;