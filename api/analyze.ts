// This file is a serverless function that will be deployed by platforms like Vercel or Netlify.
// It should be placed in the `api` directory.

import { GoogleGenAI, Type } from "@google/genai";
import type { InventoryItem, AiAnalysis } from '../types';

// The API key is read from environment variables on the server, keeping it secure.
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// The default export is the handler for the serverless function.
// It receives a Request object and must return a Response object.
export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ message: 'Method Not Allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const { inventory } = await req.json() as { inventory: InventoryItem[] };

    if (!inventory || inventory.length === 0) {
        return new Response(JSON.stringify({ message: 'Inventory data is required.' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' },
        });
    }
    
    const inventoryDataForPrompt = inventory.map(item => {
        const maxDailyUsage = item.maxMonthlyUsage / 30;
        const avgDailyUsage = item.avgMonthlyUsage / 30;
        const avgLeadTime = (item.minLeadTimeDays + item.maxLeadTimeDays) / 2;
        const safetyStock = (maxDailyUsage * item.maxLeadTimeDays) - (avgDailyUsage * avgLeadTime);
        const reorderPoint = (avgDailyUsage * avgLeadTime) + safetyStock;
        return {
            name: item.name,
            reorderPoint: Math.round(reorderPoint)
        };
    });
  
    const prompt = `
      You are an expert inventory management consultant helping a user plan for new inventory items. 
      Based on the following data, which includes item names and their calculated reorder points, provide a concise analysis for planning purposes.

      Inventory Data (reorder points are calculated based on usage and lead time to provide a buffer):
      ${JSON.stringify(inventoryDataForPrompt, null, 2)}

      Your task is to:
      1. Identify the item with the highest risk (named "highestRiskItem"). This could be due to a high reorder point, implying high demand or long lead times. Explain your reasoning briefly.
      2. Provide a list of all items and their recommended reorder points for easy reference (named "reorderRecommendations").
      3. Offer one or two sentences of general advice for establishing initial stock for these new items (named "generalAdvice").
    `;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            highestRiskItem: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: 'The name of the item with the highest risk of stocking out if not managed carefully.' },
                reason: { type: Type.STRING, description: 'A brief explanation of why this item is high-risk.' }
              }
            },
            reorderRecommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  reorderPoint: { type: Type.INTEGER }
                }
              }
            },
            generalAdvice: {
              type: Type.STRING,
              description: 'One or two sentences of general advice for establishing initial stock for new items.'
            }
          }
        }
      }
    });

    const jsonText = response.text.trim();
    const analysisResult = JSON.parse(jsonText) as AiAnalysis;

    return new Response(JSON.stringify(analysisResult), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error("Error in serverless function:", error);
    return new Response(JSON.stringify({ message: 'An internal error occurred.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
    });
  }
}