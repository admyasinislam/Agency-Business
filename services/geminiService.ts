import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize client only when needed to handle cases where key might be missing gracefully in UI
const getAiClient = () => {
  if (!apiKey) {
    console.warn("API Key is missing. AI features will not work.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const getProductRecommendations = async (
  userQuery: string, 
  availableProducts: Product[]
): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "I'm sorry, my brain (API Key) is missing currently.";

  const productContext = availableProducts.map(p => 
    `- ${p.name} (ID: ${p.id}): ${p.description}. Price: $${p.price}. Category: ${p.category}.`
  ).join('\n');

  const prompt = `
    You are PixelBot, a helpful AI sales concierge for "PixelForge", a digital agency store.
    
    Here is our product catalog:
    ${productContext}

    User Query: "${userQuery}"

    Task:
    1. Analyze the user's need.
    2. Recommend 1-3 products from the catalog that best fit their need.
    3. Explain briefly why these products are a good match.
    4. If no product fits well, politely suggest checking the "Shop" page generally or offer a generic helpful tip related to digital design/dev.
    5. Keep the tone professional, creative, and concise.
    6. Do not invent products that are not in the list.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "I couldn't generate a recommendation at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the recommendation engine right now. Please try again later.";
  }
};