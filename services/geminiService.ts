
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateWorkshopIdea(targetAudience: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a compelling workshop theme for a men's painting circle in Hebrew. 
      The target audience is: ${targetAudience}. 
      The workshop includes beer, canvas painting, and honest conversation for men who don't usually share emotions.
      Return a JSON object with 'title', 'description', and 'promptForPainting'.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            promptForPainting: { type: Type.STRING }
          },
          required: ["title", "description", "promptForPainting"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error generating workshop idea:", error);
    return null;
  }
}
