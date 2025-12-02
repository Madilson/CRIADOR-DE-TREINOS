import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const exerciseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      name: {
        type: Type.STRING,
        description: 'O nome do exercício de academia.',
      },
      muscleGroup: {
        type: Type.STRING,
        description: 'O principal grupo muscular trabalhado pelo exercício.',
      },
    },
    required: ['name', 'muscleGroup'],
  },
};

export const fetchExercises = async (query: string) => {
  if (!query) return [];

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Aja como um especialista em fitness. Forneça uma lista de 5 exercícios de academia populares e eficazes relacionados à seguinte pesquisa: "${query}". A pesquisa pode ser um grupo muscular (como 'costas' ou 'pernas'), um tipo de movimento (como 'supino' ou 'agachamento'), ou conter erros de digitação. Para cada exercício, forneça o nome exato e o principal grupo muscular que ele trabalha.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: exerciseSchema,
      },
    });

    const jsonText = response.text.trim();
    const exercises = JSON.parse(jsonText);
    return exercises;

  } catch (error) {
    console.error("Error fetching exercises from Gemini API:", error);
    return [];
  }
};