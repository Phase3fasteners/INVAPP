import type { InventoryItem, AiAnalysis } from '../types';

export const getInventoryAnalysis = async (inventory: InventoryItem[]): Promise<AiAnalysis | null> => {
  if (inventory.length === 0) {
    return null;
  }

  try {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ inventory }),
    });

    if (!response.ok) {
        const errorText = await response.text();
        console.error("Error from analysis API:", errorText);
        throw new Error(`API request failed with status ${response.status}`);
    }

    const analysis: AiAnalysis = await response.json();
    return analysis;

  } catch (error) {
    console.error("Error fetching inventory analysis:", error);
    return null;
  }
};