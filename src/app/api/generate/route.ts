import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { generateWithAI } from "@/lib/ai-provider";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { formData, images, provider = 'gemini' } = body;

    // Read skill file
    const skillPath = path.join(process.cwd(), "product-image-prompt-skill.md");
    const skillContent = fs.readFileSync(skillPath, "utf-8");

    const result = await generateWithAI(provider, formData, skillContent, images);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Generation error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
