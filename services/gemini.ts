import { GoogleGenAI, Type } from "@google/genai";
import { Slide } from "../types";

// Helper to get the API key from environment
const getApiKey = () => {
  return (process as any).env.GEMINI_API_KEY || (process as any).env.API_KEY;
};

const ai = new GoogleGenAI({ apiKey: getApiKey() });

const SYSTEM_INSTRUCTION = `
You are a world-class visual storyteller and LinkedIn strategist. 
Your goal is to explain complex concepts to a 5-year-old using simple analogies and stories.

Constraints for Visuals:
1. Characters must be generic, faceless figures (like robots, mannequins, or cute blobs).
2. STRICTLY NO EYES. The style is "eyeless minimalist 3D".
3. Style: High-end 3D clay render, vibrant colors, soft lighting, cute, Pixar-esque but abstract. 
4. The images should look expensive and high-quality.

Output Format:
Return a JSON array of slides. Each slide has:
- text: The story text for this slide (Short, punchy, 1 sentence max, very simple English).
- imagePrompt: A vivid description for a 3D image generator. Include "3D render", "cute", "soft lighting", "isometric" where appropriate.
`;

export const generateStoryScript = async (concept: string): Promise<Slide[]> => {
  const prompt = `Explain the concept: "${concept}". Create a 5-slide visual story.`;

  const response = await (ai as any).models.generateContent({
    model: 'gemini-1.5-flash',
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING },
            imagePrompt: { type: Type.STRING }
          },
          required: ["text", "imagePrompt"]
        }
      }
    }
  });

  const text = response.text || "[]";
  const rawSlides = JSON.parse(text);

  return rawSlides.map((s: any, index: number) => ({
    id: index,
    text: s.text,
    imagePrompt: s.imagePrompt,
    isLoadingImage: true
  }));
};

export const generateSlideImage = async (slide: Slide): Promise<string> => {
  const enforcedPrompt = `
    High-end 3D claymorphism render, masterpiece, 8k resolution.
    ${slide.imagePrompt}.
    IMPORTANT: Character has NO EYES. FACELESS. 
    Soft studio lighting, pastel and vibrant colors, smooth textures, cute, isometric or cinematic angle.
    Trending on ArtStation, octane render.
  `;

  try {
    const response = await (ai as any).models.generateContent({
      model: 'gemini-1.5-flash',
      contents: [{ role: 'user', parts: [{ text: enforcedPrompt }] }],
    });

    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      for (const part of candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Image generation failed", error);
    return `https://placehold.co/1024x1024/6366f1/ffffff?text=${encodeURIComponent(slide.text.substring(0, 20) + "...")}`;
  }
};

export const generateLinkedInPost = async (concept: string, slides: Slide[]): Promise<string> => {
  const storyContent = slides.map(s => `Slide ${s.id + 1}: ${s.text}`).join("\n");

  const prompt = `
    You are a top LinkedIn Ghostwriter. Write a viral LinkedIn post about: "${concept}".
    
    CRITICAL INSTRUCTIONS:
    1. Output pure plain text. No markdown. No bolding (**). No headers (##).
    2. STRICTLY NO SECTION LABELS. Do NOT use words like "Headline:", "Story:", "The Lesson:", or "CTA:".
    3. Do NOT provide multiple options. Pick the single best Hook/Headline.
    
    Structure the post exactly like this (but without the labels):
    [One catchy, viral Hook/Headline]
    
    [The simplified story from the slides, written as a cohesive narrative]
    
    [3 short bullet points (using simple dashes -) summarizing the key value/lesson]
    
    [One engaging question to start a discussion]
    
    Story data:
    ${storyContent}
  `;

  const response = await (ai as any).models.generateContent({
    model: 'gemini-1.5-flash',
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
  });

  let cleanText = response.text || "";
  cleanText = cleanText.replace(/\*\*/g, "");
  cleanText = cleanText.replace(/##/g, "");
  cleanText = cleanText.replace(/__/g, "");
  cleanText = cleanText.replace(/(Headline:|Story:|Lesson:|CTA:)/gi, "");

  return cleanText.trim() || "Failed to generate post.";
};