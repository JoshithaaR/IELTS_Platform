import { NextRequest, NextResponse } from "next/server";
import openai from "@/lib/openai";
import { MULTI_AGENT_SYSTEM_PROMPT } from "@/lib/agents/prompts";

export async function POST(req: NextRequest) {
  try {
    const { response, question } = await req.json();

    if (!response) {
      return NextResponse.json({ error: "No response provided" }, { status: 400 });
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
          content: `Task Type: Speaking\nQuestion asked: "${question}"\nUser's spoken response: "${response}"\n\nEvaluate this strictly as IELTS speaking. Output JSON strictly.` 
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
      { error: error?.message || "Failed to evaluate via Groq API." }, 
      { status: 500 }
    );
  }
}
