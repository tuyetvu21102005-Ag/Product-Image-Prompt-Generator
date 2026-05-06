import { GoogleGenerativeAI, Part } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function generateProductPrompt(formData: any, skillContent: string, images?: { product?: string, model?: string }) {
  const model = genAI.getGenerativeModel({ 
    model: "gemini-2.0-flash",
    generationConfig: {
      responseMimeType: "application/json",
    }
  });

  const promptParts: (string | Part)[] = [];

  const systemPrompt = `
    You are an expert AI Product Image Prompt Engineer. 
    Your task is to follow the rules defined in the "Product Image Prompt Generator — Ads-Focused" skill system.
    
    SKILL SYSTEM RULES:
    ${skillContent}
    
    USER INPUT:
    ${JSON.stringify(formData, null, 2)}
    
    GOAL:
    Generate a high-converting advertisement prompt according to the steps and templates in the skill.
    
    OUTPUT FORMAT (JSON):
    {
      "hookStrategy": {
        "type": "transformation | problem-solution | aspirational",
        "reason": "Explain why this hook was chosen"
      },
      "prompt": "The complete English prompt",
      "negativePrompt": "The standard negative prompt plus any specifics",
      "whyWorks": "2-3 sentences explaining why this concept converts",
      "variants": [
        { "title": "Variant 2", "description": "Short description of variant" },
        { "title": "Variant 3", "description": "Short description of variant" }
      ]
    }
  `;

  promptParts.push(systemPrompt);

  if (images?.product) {
    promptParts.push({
      inlineData: {
        data: images.product.split(",")[1],
        mimeType: "image/jpeg"
      }
    });
    promptParts.push("Above is the product image for reference.");
  }

  if (images?.model) {
    promptParts.push({
      inlineData: {
        data: images.model.split(",")[1],
        mimeType: "image/jpeg"
      }
    });
    promptParts.push("Above is the model image for reference. Maintain facial features as per Template C.");
  }

  const result = await model.generateContent(promptParts);
  const response = await result.response;
  return JSON.parse(response.text());
}
