import { GoogleGenAI } from "@google/genai";

export const getNutritionAdvice = async (userQuery: string) => {
  // Ensure the API key exists before attempting initialization
  if (!process.env.API_KEY || process.env.API_KEY === "your_actual_api_key_here") {
    console.warn("Gemini API Key is missing. Please set VITE_API_KEY in your .env file and restart the dev server.");
    return "I'm currently in demo mode. Please configure the API key to enable my full nutritional intelligence!";
  }

  try {
    // ALWAYS initialize using this specific named parameter format
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuery,
      config: {
        systemInstruction: `You are a professional nutrition advisor for Vitality Nutrition. 
        You provide evidence-based, supportive health advice. 
        If users ask about buying products, mention our '30-Day Anti-Inflammatory Guide' or 'Personalized Meal Planning'. 
        Be concise and empathetic. Always include a disclaimer that you are an AI and they should consult a doctor.`,
        temperature: 0.7,
      },
    });
    
    // .text is a property, not a method.
    return response.text || "I'm sorry, I couldn't generate a response. Please try rephrasing your question.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a little trouble connecting to my knowledge base. Please try again in a moment!";
  }
};