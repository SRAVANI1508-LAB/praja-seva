
import { GoogleGenAI, Type } from "@google/genai";
import { ProblemReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Checks if a new problem is a duplicate of existing problems using Gemini.
 */
export const checkDuplicateProblem = async (
  newProblem: { description: string; category: string; district: string; city: string },
  existingProblems: ProblemReport[]
): Promise<boolean> => {
  const potentialDuplicates = existingProblems.filter(
    (p) => p.category === newProblem.category && p.district === newProblem.district && p.city === newProblem.city
  );

  if (potentialDuplicates.length === 0) return false;

  const prompt = `
    New Report: "${newProblem.description}"
    Existing Reports:
    ${potentialDuplicates.map((p, i) => `${i + 1}. "${p.description}"`).join('\n')}
    Is the new report a duplicate of any existing ones? Answer in JSON { "isDuplicate": boolean }.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });
    const result = JSON.parse(response.text || '{"isDuplicate": false}');
    return result.isDuplicate;
  } catch (error) {
    return false;
  }
};

/**
 * Transcribes or summarizes media content (image/audio/video) using Gemini.
 */
export const transcribeMedia = async (
  mediaData: string, 
  mimeType: string, 
  category: string
): Promise<string> => {
  try {
    const base64Data = mediaData.split(',')[1] || mediaData;
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { inlineData: { data: base64Data, mimeType } },
          { text: `Analyze this media for a civic reporting app. The category is ${category}. 
             Briefly describe the visual/audible evidence of the problem. 
             Focus on severity and specific location cues if any. Maximum 2 sentences.` }
        ]
      }
    });

    return response.text || "Media analyzed by AI.";
  } catch (error) {
    console.error("Transcription Error:", error);
    return "AI analysis unavailable.";
  }
};
