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
        const avgDailyUsage = item.avgMonthlyUsage / 30;
        const maxDailyUsage = item.maxMonthlyUsage / 30;
        const safetyStock = (maxDailyUsage * item.maxLeadTimeDays) - (avgDailyUsage * item.leadTimeDays);
        const reorderPoint = (avgDailyUsage * item.leadTimeDays) + safetyStock;
        return {
            name: item.name,
            currentStock: item.currentStock,
            reorderPoint: Math.round(reorderPoint)
        };
    });
  
    const prompt = `
      You are an expert inventory management analyst. Based on the following inventory data, provide a concise analysis.
  
      Inventory Data:
      ${JSON.stringify(inventoryDataForPrompt, null, 2)}
  
      Analyze the data and identify the most critical item needing attention, list all items that should be reordered, and provide general advice.
    `;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mostCriticalItem: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: 'The name of the most critical item.' },
                reason: { type: Type.STRING, description: 'A brief explanation of why this item is the most critical.' }
              }
            },
            itemsToReorder: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  currentStock: { type: Type.INTEGER },
                  reorderPoint: { type: Type.INTEGER }
                }
              }
            },
            generalAdvice: {
              type: Type.STRING,
              description: 'One or two sentences of general advice for improving inventory management.'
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