export interface InventoryItem {
  id: string;
  name: string;
  avgMonthlyUsage: number;
  maxMonthlyUsage: number;
  leadTimeDays: number;
  maxLeadTimeDays: number;
  currentStock: number;
}

export interface AiAnalysis {
  mostCriticalItem: {
    name: string;
    reason: string;
  };
  itemsToReorder: {
    name: string;
    currentStock: number;
    reorderPoint: number;
  }[];
  generalAdvice: string;
}
