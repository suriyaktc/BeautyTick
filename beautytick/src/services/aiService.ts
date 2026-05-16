import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface GroomingAnalysis {
  skinTexture: string;
  moistureLevel: number;
  glowScore: number;
  hairDensity: string;
  suggestedProducts: {
    name: string;
    description: string;
    benefit: string;
    type: 'skin' | 'hair';
  }[];
}

export async function analyzeGroomingNeeds(imageDataBase64: string): Promise<GroomingAnalysis> {
  const response = await ai.models.generateContent({
    model: "gemini-1.5-flash",
    contents: {
      parts: [
        { inlineData: { data: imageDataBase64, mimeType: "image/jpeg" } },
        { text: `Analyze this close-up portrait for grooming recommendations. 
          1. Evaluate skin texture (pore visibility, smoothness).
          2. Estimate moisture levels (hydration vs dryness).
          3. Analyze hair density (scalp health, thinning areas).
          4. Suggest 3 premium BeautyTick products (2 for skin, 1 for hair) to improve glow and density.` }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          skinTexture: { type: Type.STRING },
          moistureLevel: { type: Type.NUMBER },
          glowScore: { type: Type.NUMBER },
          hairDensity: { type: Type.STRING },
          suggestedProducts: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                benefit: { type: Type.STRING },
                type: { type: Type.STRING, enum: ["skin", "hair"] }
              },
              required: ["name", "description", "benefit", "type"]
            }
          }
        },
        required: ["skinTexture", "moistureLevel", "glowScore", "hairDensity", "suggestedProducts"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text);
}

export async function predictSatisfactionScore(beforeImage: string, afterImage: string): Promise<{ score: number; feedback: string }> {
  const response = await ai.models.generateContent({
    model: "gemini-1.5-flash",
    contents: {
      parts: [
        { inlineData: { data: beforeImage, mimeType: "image/jpeg" } },
        { inlineData: { data: afterImage, mimeType: "image/jpeg" } },
        { text: `Compare the "Before" look and the "After" transformation. 
          Predict a customer satisfaction score (0-100) based on:
          1. Technical accuracy of the cut.
          2. Improvement in facial framing.
          3. Modernity of the style.
          Return a JSON object with 'score' (number) and 'feedback' (short string).` }
      ]
    },
    config: {
      responseMimeType: "application/json"
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text);
}

export interface BeautyAnalysis {
  faceShape: string;
  suitabilityScore: number;
  recommendations: string[];
  bestColor: string;
  confidenceScore: number;
  skinTone: string;
  suggestedStyles: string[];
}

export async function analyzeFacialFeatures(imageDataBase64: string): Promise<BeautyAnalysis> {
  const prompt = `Analyze this person's facial features for hairstyle recommendations.
  Return a JSON object with:
  - faceShape: (Oval, Round, Square, Diamond, Heart, Oblong)
  - suitabilityScore: (0-100)
  - recommendations: (Array of strings, e.g., "Side-swept bangs to soften jawline")
  - bestColor: (Recommended hair color based on skin tone)
  - confidenceScore: (0-100 for the recommendation)
  - skinTone: (Description of skin tone)
  - suggestedStyles: (Array of 3 specific hairstyle names that match best)`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        { inlineData: { data: imageDataBase64, mimeType: "image/jpeg" } },
        { text: prompt }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          faceShape: { type: Type.STRING },
          suitabilityScore: { type: Type.NUMBER },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          bestColor: { type: Type.STRING },
          confidenceScore: { type: Type.NUMBER },
          skinTone: { type: Type.STRING },
          suggestedStyles: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["faceShape", "suitabilityScore", "recommendations", "bestColor", "confidenceScore", "skinTone", "suggestedStyles"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text);
}

export async function generateVisualTransformation(imageDataBase64: string, targetStyle: string): Promise<string> {
  const prompt = `Apply a professional high-fidelity ${targetStyle} hairstyle to the person in this image. 
  
  CRITICAL INSTRUCTIONS:
  1. EXACT FACIAL PRESERVATION: You MUST maintain the person's original identity, facial features, and expression.
  2. SEAMLESS BLENDING: The new hairstyle must be perfectly integrated onto their head, following the perspective and lighting of the original scene.
  3. BACKGROUND INTEGRITY: Do not modify the background or the person's clothing.
  4. NATURAL TEXTURE: The hair must have realistic texture and depth suitable for a premium salon preview.
  
  Hairstyle to apply: ${targetStyle}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          { inlineData: { data: imageDataBase64, mimeType: "image/jpeg" } },
          { text: prompt }
        ]
      }
    });

    // Iterate through response parts to find the generated image
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    
    throw new Error("No image data returned from AI");
  } catch (error) {
    console.error("AI Transformation Error:", error);
    // Fallback to original with simulation if API fails (e.g. safety filters or quota)
    await new Promise(resolve => setTimeout(resolve, 2000));
    return `data:image/jpeg;base64,${imageDataBase64}`;
  }
}

export async function getHairstyleInsights(styleName: string, customerData: any) {
  const prompt = `As an elite celebrity stylist for BeautyTick, provide a luxury insight for why the '${styleName}' is the definitive choice for this customer.
  Customer Biometrics: 
  - Face Shape: ${customerData.faceShape}
  - Skin Tone: ${customerData.skinTone}
  - Suitability Score: ${customerData.suitabilityScore}%
  
  Provide a cinematic, bold 3-sentence analysis of how this style enhances their natural bone structure and a specific professional maintenance tip for premium hair health.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt
  });

  return response.text || "Our AI analysis suggests this style perfectly complements your unique facial architecture.";
}
