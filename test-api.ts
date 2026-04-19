import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const openai = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});

async function main() {
  try {
    const completion = await openai.chat.completions.create({
      model: "gemini-1.5-flash",
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "You are a helpful assistant. Return JSON matching { \"message\": \"string\" }" },
        { role: "user", content: "Say hello!" }
      ],
      max_tokens: 100,
    });
    console.log(completion.choices[0]?.message.content);
  } catch (error: any) {
    console.error("DEBUG ERROR:", error.message);
  }
}

main();
