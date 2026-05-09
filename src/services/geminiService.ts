import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const analyzePlantImage = async (base64Image: string, mimeType: string): Promise<AnalysisResult> => {
  const prompt = `Analyze this image of a plant or leaf. 
  Identify the plant species and check for any signs of disease or pests.
  Provide a list of common organic treatments and landscaping best practices for the identified issues.
  Be precise and use professional horticultural terminology.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          { text: prompt },
        ],
      },
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        required: ["plantName", "isHealthy", "diseases", "confidenceScore", "description", "careTips"],
        properties: {
          plantName: { type: Type.STRING, description: "Common and scientific name of the plant" },
          isHealthy: { type: Type.BOOLEAN, description: "True if no significant disease is detected" },
          diseases: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              required: ["name", "confidence", "treatments"],
              properties: {
                name: { type: Type.STRING, description: "Name of the disease or pest" },
                confidence: { type: Type.NUMBER, description: "Confidence score from 0 to 1" },
                treatments: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "List of organic treatments or actions"
                }
              }
            }
          },
          confidenceScore: { type: Type.NUMBER, description: "Overall identification confidence from 0 to 1" },
          description: { type: Type.STRING, description: "Detailed description of findings" },
          careTips: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "General care tips for this plant"
          }
        }
      }
    },
  });

  if (!response.text) {
    throw new Error("No response from AI");
  }

  return JSON.parse(response.text) as AnalysisResult;
};
