import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this context, we'll log an error.
  console.error("Gemini API key not found in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const generateContent = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating content with Gemini:", error);
    return "Could not generate AI content at this time. Please try again later.";
  }
};

export const getAiInsight = async (usageData: string): Promise<string> => {
  const prompt = `
    Based on the following smart home data, generate a single, concise, actionable energy-saving insight or alert for the user.
    The insight should be a single sentence and suggest a clear action. Frame it as if you are an AI assistant.
    Do not use markdown.

    Data: "${usageData}"
  `;
  return generateContent(prompt);
};

export const getWellnessTip = async (): Promise<string> => {
  const prompt = "Generate a short, simple, and encouraging daily wellness tip. The tip should be a single sentence. Do not use markdown.";
  return generateContent(prompt);
};

// FIX: Refactored to use Gemini's JSON mode for more reliable output.
// This enforces the model to return a JSON array of strings, avoiding manual string parsing and cleaning.
export const getTailoredTips = async (reportData: string): Promise<string[]> => {
    const prompt = `
    Analyze this monthly energy report and provide 3 tailored, actionable tips for the user to save more energy next month.
    Keep the tips concise, practical, and easy to understand.
    Provide exactly 3 tips.
    
    Report Data: "${reportData}"
    `;
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.STRING,
              description: 'An energy saving tip.'
            },
          },
        },
      });
      const tips = JSON.parse(response.text);
      return Array.isArray(tips) ? tips : ["AI could not generate tips in the correct format."];
    } catch (error) {
        console.error("Error generating or parsing AI-generated tips:", error);
        return ["Upgrade to smart power strips.", "Utilize natural light more.", "Check for drafts around windows and doors."];
    }
};
