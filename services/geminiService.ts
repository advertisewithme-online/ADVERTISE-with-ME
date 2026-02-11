
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const getYogaGuidance = async (userPrompt: string): Promise<string> => {
  if (!API_KEY) return "AI services are currently unavailable. Please check back later.";

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `You are a wise and compassionate Yoga Guru named 'PranaAI'. 
        Your goal is to help students find the right yoga practices for their current physical and mental state.
        Keep responses concise, encouraging, and focused on holistic well-being.
        If someone asks for a sequence, provide 3-5 poses with brief instructions.
        Avoid medical advice; always suggest consulting a professional for injuries.`,
        temperature: 0.7,
      },
    });

    return response.text || "I am reflecting on your path. Could you try asking in a different way?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The flow of connection was interrupted. Please try again shortly.";
  }
};
