
import { GoogleGenAI, Type } from "@google/genai";
import { Recipe, SearchFilters } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateRecipes = async (ingredients: string[], filters: SearchFilters): Promise<Recipe[]> => {
  const model = 'gemini-3-flash-preview';
  
  const prompt = `Génère 3 recettes culinaires créatives en utilisant principalement ces ingrédients : ${ingredients.join(", ")}.
  Paramètres :
  - Végétarien : ${filters.vegetarian ? 'Oui' : 'Indifférent'}
  - Sans Gluten : ${filters.glutenFree ? 'Oui' : 'Indifférent'}
  - Rapide (< 30 min) : ${filters.quick ? 'Oui' : 'Indifférent'}
  - Économique : ${filters.budget ? 'Oui' : 'Indifférent'}
  - Mode Vide-Frigo : ${filters.fridgeMode ? 'Priorité maximale aux ingrédients fournis, minimiser les ajouts extérieurs' : 'Normal'}
  
  Pour chaque recette, indique les ingrédients manquants s'il y en a, et suggère des alternatives pour ces manques.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction: "Tu es un chef expert en cuisine anti-gaspillage. Ton but est de créer des recettes délicieuses et simples à partir des ingrédients fournis. Réponds toujours en français structuré JSON.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING },
            prepTime: { type: Type.STRING },
            difficulty: { type: Type.STRING, description: "Facile, Moyen ou Difficile" },
            ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
            missingIngredients: { type: Type.ARRAY, items: { type: Type.STRING } },
            instructions: { type: Type.ARRAY, items: { type: Type.STRING } },
            tips: { type: Type.STRING },
            alternatives: { 
              type: Type.OBJECT,
              description: "Dictionnaire des ingrédients manquants et leurs substituts possibles"
            },
            isVegetarian: { type: Type.BOOLEAN },
            isGlutenFree: { type: Type.BOOLEAN },
            isBudget: { type: Type.BOOLEAN },
            isQuick: { type: Type.BOOLEAN }
          },
          required: ["id", "title", "prepTime", "difficulty", "ingredients", "missingIngredients", "instructions"]
        }
      }
    }
  });

  try {
    const recipes: Recipe[] = JSON.parse(response.text || '[]');
    return recipes;
  } catch (error) {
    console.error("Failed to parse recipes:", error);
    return [];
  }
};
