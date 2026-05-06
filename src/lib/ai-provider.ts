import { generateProductPrompt } from "./gemini";

export type AIProvider = 'gemini' | 'deepseek';

export async function generateWithAI(
  provider: AIProvider,
  formData: any,
  skillContent: string,
  images?: { product?: string; model?: string }
) {
  if (provider === 'gemini') {
    return await generateProductPrompt(formData, skillContent, images);
  }
  
  if (provider === 'deepseek') {
    // Placeholder for Deepseek logic
    throw new Error("Deepseek integration coming soon in MVP phase.");
  }

  throw new Error("Invalid AI provider");
}
