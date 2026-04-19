import { NextRequest, NextResponse } from "next/server";
import openai from "@/lib/openai";
import { MULTI_AGENT_SYSTEM_PROMPT } from "@/lib/agents/prompts";

export async function POST(req: NextRequest) {
  try {
    const { essay, topic } = await req.json();

    if (!essay) {
      return NextResponse.json({ error: "No essay provided" }, { status: 400 });
    }

    if (essay.split(" ").length > 400) {
      return NextResponse.json({ error: "Essay too long. Max 300 words recommended." }, { status: 400 });
    }

    const apiKey = process.env.GROQ_API_KEY || process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("Missing API_KEY in environment variables. Have you updated .env.local and restarted the server?");
    }

    const completion = await openai.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: MULTI_AGENT_SYSTEM_PROMPT },
        { 
          role: "user", 
          content: `Task Type: Writing\nEssay Topic (if any): "${topic}"\nUser's Essay: "${essay}"\n\nEvaluate this strictly as IELTS Writing. Output JSON strictly.` 
        }
      ],
      max_tokens: 1500,
    });

    const resultText = completion.choices[0]?.message.content;
    
    if (!resultText) {
      throw new Error("No response from Groq API");
    }

    const evaluation = JSON.parse(resultText);

    return NextResponse.json(evaluation);
  } catch (error: any) {
    console.error("Evaluation Error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to evaluate essay via Groq API." }, 
      { status: 500 }
    );
  }
}
