
import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const recipeSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      recipeName: {
        type: Type.STRING,
        description: "The name of the recipe.",
      },
      description: {
        type: Type.STRING,
        description: "A short, appetizing description of the dish.",
      },
      prepTime: {
        type: Type.STRING,
        description: "Estimated preparation time (e.g., '15 minutes').",
      },
      cookTime: {
        type: Type.STRING,
        description: "Estimated cooking time (e.g., '30 minutes').",
      },
      ingredients: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING,
        },
        description: "A list of all ingredients required for the recipe.",
      },
      instructions: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING,
        },
        description: "Step-by-step cooking instructions.",
      },
    },
    required: ["recipeName", "description", "prepTime", "cookTime", "ingredients", "instructions"],
  },
};

export const generateRecipes = async (ingredients: string[]): Promise<Recipe[]> => {
  if (ingredients.length === 0) {
    return [];
  }

  const prompt = `You are a creative and professional chef. Your task is to generate two distinct and delicious recipes based on the following list of ingredients: ${ingredients.join(", ")}. 
  
  You can assume common pantry staples like salt, pepper, olive oil, and water are available. 
  
  Prioritize using the provided ingredients in your recipes. The recipes should be well-described and easy to follow.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });

    const jsonText = response.text.trim();
    const recipes = JSON.parse(jsonText) as Recipe[];
    return recipes;
  } catch (error) {
    console.error("Error generating recipes:", error);
    throw new Error("Failed to generate recipes. Please try again.");
  }
};
