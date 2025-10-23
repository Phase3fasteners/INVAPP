export interface InventoryItem {
  id: string;
  name: string;
  avgMonthlyUsage: number;
  maxMonthlyUsage: number;
  minLeadTimeDays: number;
  maxLeadTimeDays: number;
  minOrderQuantity: number;
}

export interface AiAnalysis {
  highestRiskItem: {
    name: string;
    reason: string;
  };
  reorderRecommendations: {
    name: string;
    reorderPoint: number;
  }[];
  generalAdvice: string;
}