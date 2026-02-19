
import { GoogleGenAI } from "@google/genai";

/**
 * Generates a campaign description using Gemini AI.
 * Follows @google/genai coding guidelines.
 */
export const generateCampaignDescription = async (
  title: string,
  category: string,
  keyPoints: string
): Promise<string> => {
  try {
    // ALWAYS use new GoogleGenAI({ apiKey: process.env.API_KEY }) directly before making a call.
    // The API key is assumed to be available in the environment.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
      Tu es un expert en rédaction pour une plateforme de crowdfunding solidaire en Afrique (Côte d'Ivoire).
      Rédige une description touchante, claire et motivante pour une cagnotte.
      
      Titre: ${title}
      Catégorie: ${category}
      Points clés à inclure: ${keyPoints}
      
      Ton: Empathique, digne de confiance, urgent mais poli.
      Format: Texte brut, environ 100-150 mots. Pas de markdown complexe.
    `;

    // Query GenAI with both the model name and prompt in a single generateContent call.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    // Extracting text output directly from the .text property (not a method).
    return response.text || "Impossible de générer la description.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Une erreur est survenue lors de la génération du texte.";
  }
};
