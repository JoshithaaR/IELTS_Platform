import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY || process.env.GEMINI_API_KEY || "missing_key",
  baseURL: "https://api.groq.com/openai/v1"
});

export default openai;
